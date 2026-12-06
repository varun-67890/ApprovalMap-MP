
"""Persistent LangChain-Chroma storage and semantic retrieval.

Uses stable document IDs, batch-level recovery, and existing-ID checks
to safely resume interrupted Gemini embedding jobs.
"""

import hashlib
import os
import time
from pathlib import Path

from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_core.retrievers import BaseRetriever

from backend.rag.embedding_model import get_embedding_model


ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(ENV_PATH)

DB_PATH = Path(
    os.getenv(
        "RAG_VECTORSTORE_PATH",
        str(Path(__file__).parent / "vectorstore_langchain_gemini"),
    )
)

COLLECTION_NAME = os.getenv(
    "RAG_COLLECTION_NAME",
    "approvalmap_documents_gemini",
)

BATCH_SIZE = 16
BATCH_DELAY = 10
MAX_RETRIES = 3

DEFAULT_TOP_K = 5


def get_vector_store() -> Chroma:
    """Connect to the persistent Chroma collection."""
    DB_PATH.mkdir(parents=True, exist_ok=True)

    return Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=get_embedding_model(),
        persist_directory=str(DB_PATH),
    )


def _document_id(document: Document) -> str:
    """Generate a stable ID for each document chunk."""
    metadata = document.metadata or {}

    stable = (
        f"{metadata.get('source', '')}|"
        f"{metadata.get('page', '')}|"
        f"{metadata.get('start_index', '')}|"
        f"{document.page_content}"
    )

    return hashlib.sha256(stable.encode("utf-8")).hexdigest()


def _get_existing_ids(store: Chroma) -> set[str]:
    """Retrieve all IDs already stored in ChromaDB."""
    result = store.get(include=["metadatas"])
    return set(result.get("ids", []))


def _get_existing_batch_ids(
    store: Chroma,
    batch_ids: list[str],
) -> set[str]:
    """Check which IDs from a batch are already stored."""
    if not batch_ids:
        return set()

    result = store.get(
        ids=batch_ids,
        include=["metadatas"],
    )

    return set(result.get("ids", []))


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
    """Store new chunks while preserving existing ChromaDB records."""
    if not chunks:
        print("No documents to store.")
        return 0

    store = get_vector_store()

    print("Checking existing ChromaDB document IDs...")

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
            # Refresh IDs before every attempt. This protects against
            # chunks that may have been stored before an interruption.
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
                        "Ingestion has stopped. Previously stored chunks "
                        "are preserved. Run --ingest again after the "
                        "quota resets."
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
                    f"Temporary Gemini rate limit. "
                    f"Retry {attempt}/{MAX_RETRIES} "
                    f"after {wait_time} seconds."
                )

                time.sleep(wait_time)

        if start + BATCH_SIZE < total_new:
            time.sleep(BATCH_DELAY)

    print("\nINGESTION SUMMARY")
    print(f"New chunks stored in this run: {stored}")
    print("Existing ChromaDB records were preserved.")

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
    """Search ChromaDB and return relevant documents with scores."""
    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    if top_k < 1:
        raise ValueError("top_k must be at least 1.")

    store = get_vector_store()

    return store.similarity_search_with_relevance_scores(
        query.strip(),
        k=top_k,
    )
