
"""Persistent LangChain-Qdrant storage and semantic retrieval.

Uses stable UUID document IDs, batch-level recovery, and existing-ID
checks to safely resume interrupted Gemini embedding jobs.
"""

import hashlib
import os
import time
import uuid
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.retrievers import BaseRetriever
from langchain_qdrant import QdrantVectorStore
from qdrant_client import QdrantClient, models

from backend.rag.embedding_model import get_embedding_model


ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(ENV_PATH)

QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")

COLLECTION_NAME = os.getenv(
    "QDRANT_COLLECTION_NAME",
    "approvalmap_documents_gemini",
)

VECTOR_SIZE = 3072

BATCH_SIZE = 16
BATCH_DELAY = 10
MAX_RETRIES = 3

DEFAULT_TOP_K = 5


@lru_cache(maxsize=1)
def get_qdrant_client() -> QdrantClient:
    """Connect to the configured Qdrant Cloud cluster."""
    if not QDRANT_URL or not QDRANT_API_KEY:
        raise RuntimeError(
            "QDRANT_URL and QDRANT_API_KEY must be configured "
            "in backend/.env or the deployment environment."
        )

    return QdrantClient(
        url=QDRANT_URL,
        api_key=QDRANT_API_KEY,
        timeout=60,
    )


def _ensure_collection(client: QdrantClient) -> None:
    """Create the collection if it does not already exist."""
    if client.collection_exists(COLLECTION_NAME):
        return

    client.create_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=models.VectorParams(
            size=VECTOR_SIZE,
            distance=models.Distance.COSINE,
        ),
    )

    print(f"Created Qdrant collection: {COLLECTION_NAME}")


@lru_cache(maxsize=1)
def get_vector_store() -> QdrantVectorStore:
    """Connect to the persistent Qdrant collection."""
    client = get_qdrant_client()
    _ensure_collection(client)

    return QdrantVectorStore(
        client=client,
        collection_name=COLLECTION_NAME,
        embedding=get_embedding_model(),
    )


def _document_id(document: Document) -> str:
    """Generate a stable UUID for each document chunk."""
    metadata = document.metadata or {}

    stable = (
        f"{metadata.get('source', '')}|"
        f"{metadata.get('page', '')}|"
        f"{metadata.get('start_index', '')}|"
        f"{document.page_content}"
    )

    digest = hashlib.sha256(
        stable.encode("utf-8")
    ).hexdigest()

    # Qdrant point IDs must be UUIDs or unsigned integers.
    return str(uuid.UUID(hex=digest[:32]))


def _get_existing_ids(store: QdrantVectorStore) -> set[str]:
    """Retrieve all IDs already stored in Qdrant."""
    client = store.client
    existing_ids = set()
    offset = None

    while True:
        points, next_offset = client.scroll(
            collection_name=COLLECTION_NAME,
            limit=1000,
            offset=offset,
            with_payload=False,
            with_vectors=False,
        )

        existing_ids.update(str(point.id) for point in points)

        if next_offset is None:
            break

        offset = next_offset

    return existing_ids


def _get_existing_batch_ids(
    store: QdrantVectorStore,
    batch_ids: list[str],
) -> set[str]:
    """Check which IDs from a batch are already stored."""
    if not batch_ids:
        return set()

    points = store.client.retrieve(
        collection_name=COLLECTION_NAME,
        ids=batch_ids,
        with_payload=False,
        with_vectors=False,
    )

    return {str(point.id) for point in points}


def _is_daily_quota_error(error: Exception) -> bool:
    """Identify exhausted daily Gemini quotas."""
    message = str(error).lower()

    daily_quota_terms = (
        "per_day",
        "perday",
        "per day",
        "requests per day",
        "daily limit",
        "daily quota",
        "free_tier_requests_per_day",
    )

    return any(term in message for term in daily_quota_terms)


def _is_rate_limit_error(error: Exception) -> bool:
    """Identify temporary API rate limits."""
    message = str(error).upper()

    return (
        "429" in message
        or "RESOURCE_EXHAUSTED" in message
        or "TOO MANY REQUESTS" in message
    )


def store_documents(chunks: list[Document]) -> int:
    """Store new chunks while preserving existing Qdrant records."""
    if not chunks:
        print("No documents to store.")
        return 0

    store = get_vector_store()

    print("Checking existing Qdrant document IDs...")

    existing_ids = _get_existing_ids(store)

    new_documents = []
    new_ids = []
    seen_ids = set()

    for document in chunks:
        document_id = _document_id(document)

        if document_id in existing_ids or document_id in seen_ids:
            continue

        seen_ids.add(document_id)
        new_documents.append(document)
        new_ids.append(document_id)

    skipped = len(chunks) - len(new_documents)

    print(f"Already stored or duplicate: {skipped}")
    print(f"New chunks to process: {len(new_documents)}")

    if not new_documents:
        print("Knowledge base is already up to date.")
        return 0

    total_new = len(new_documents)
    stored = 0

    for start in range(0, total_new, BATCH_SIZE):
        batch = new_documents[start:start + BATCH_SIZE]
        batch_ids = new_ids[start:start + BATCH_SIZE]

        for attempt in range(1, MAX_RETRIES + 1):
            existing_batch_ids = _get_existing_batch_ids(
                store,
                batch_ids,
            )

            missing_items = [
                (document, document_id)
                for document, document_id in zip(batch, batch_ids)
                if document_id not in existing_batch_ids
            ]

            if not missing_items:
                print(
                    f"Batch {start // BATCH_SIZE + 1}: "
                    "all chunks already stored; skipping."
                )
                break

            missing_documents = [
                item[0] for item in missing_items
            ]
            missing_ids = [
                item[1] for item in missing_items
            ]

            try:
                store.add_documents(
                    documents=missing_documents,
                    ids=missing_ids,
                )

                stored += len(missing_documents)

                print(
                    f"New chunks stored: {stored}/{total_new}"
                )

                break

            except Exception as error:
                if _is_daily_quota_error(error):
                    raise RuntimeError(
                        "Gemini daily embedding quota is exhausted. "
                        "Ingestion has stopped. Previously stored Qdrant "
                        "chunks are preserved. Run --ingest again after "
                        "the quota resets."
                    ) from error

                if not _is_rate_limit_error(error):
                    raise

                if attempt == MAX_RETRIES:
                    raise RuntimeError(
                        f"Batch {start // BATCH_SIZE + 1} failed after "
                        f"{MAX_RETRIES} attempts. Run --ingest again "
                        "to resume from chunks not yet stored."
                    ) from error

                wait_time = 60 * attempt

                print(
                    f"Temporary rate limit. "
                    f"Retry {attempt}/{MAX_RETRIES} "
                    f"after {wait_time} seconds."
                )

                time.sleep(wait_time)

        if start + BATCH_SIZE < total_new:
            time.sleep(BATCH_DELAY)

    print("\nINGESTION SUMMARY")
    print(f"New chunks stored in this run: {stored}")
    print("Existing Qdrant records were preserved.")

    return stored


def get_retriever(top_k: int = DEFAULT_TOP_K) -> BaseRetriever:
    """Create a native LangChain retriever for semantic search."""
    if top_k < 1:
        raise ValueError("top_k must be at least 1.")

    store = get_vector_store()

    return store.as_retriever(
        search_type="similarity",
        search_kwargs={"k": top_k},
    )


def search_documents(
    query: str,
    top_k: int = DEFAULT_TOP_K,
) -> list[tuple[Document, float]]:
    """Search Qdrant and return relevant documents with scores."""
    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    if top_k < 1:
        raise ValueError("top_k must be at least 1.")

    store = get_vector_store()

    return store.similarity_search_with_relevance_scores(
        query.strip(),
        k=top_k,
    )
