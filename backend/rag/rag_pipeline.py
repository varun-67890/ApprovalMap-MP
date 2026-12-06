
"""ApprovalMap MP: local chunk preparation and resumable Gemini ingestion."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from langchain_core.documents import Document

from backend.rag.document_loader import load_documents
from backend.rag.text_splitter import split_documents
from backend.rag.retriever import store_documents

RAG_FOLDER = Path(__file__).resolve().parent
PREPARED_CHUNKS_PATH = RAG_FOLDER / "prepared_chunks.jsonl"

def prepare_chunks() -> int:
    """Prepare and save chunks without calling Gemini."""
    print("STEP 1/3: Loading source documents...")
    documents = load_documents()

    if not documents:
        print("No supported source documents were found.")
        return 0

    print(f"Documents loaded: {len(documents)}")

    print("STEP 2/3: Splitting documents locally...")
    chunks = split_documents(documents)
    print(f"Chunks prepared: {len(chunks)}")

    print("STEP 3/3: Saving prepared chunks...")
    temporary_path = PREPARED_CHUNKS_PATH.with_suffix(".jsonl.tmp")

    with temporary_path.open("w", encoding="utf-8") as output:
        for chunk in chunks:
            row = {
                "page_content": chunk.page_content,
                "metadata": chunk.metadata or {},
            }
            output.write(json.dumps(row, ensure_ascii=False) + "\n")

    temporary_path.replace(PREPARED_CHUNKS_PATH)

    print(f"Saved to: {PREPARED_CHUNKS_PATH}")
    print("No Gemini API calls were made.")
    print("ChromaDB was not modified.")

    return len(chunks)


def load_prepared_chunks() -> list[Document]:
    """Load locally prepared chunks."""
    if not PREPARED_CHUNKS_PATH.exists():
        raise FileNotFoundError(
            "Prepared chunks not found. Run with --prepare first."
        )

    chunks = []

    with PREPARED_CHUNKS_PATH.open("r", encoding="utf-8") as source:
        for line_number, line in enumerate(source, start=1):
            if not line.strip():
                continue

            try:
                row = json.loads(line)
                chunks.append(
                    Document(
                        page_content=row["page_content"],
                        metadata=row.get("metadata", {}),
                    )
                )
            except (json.JSONDecodeError, KeyError) as error:
                raise ValueError(
                    f"Invalid prepared chunk at line {line_number}: {error}"
                ) from error

    return chunks


def ingest_prepared_chunks() -> int:
    """Embed and store chunks using the existing resumable ChromaDB logic."""
    chunks = load_prepared_chunks()

    print(f"Prepared chunks available: {len(chunks)}")
    print("Existing ChromaDB records will be preserved.")
    print("Starting Gemini embedding...")

    try:
        stored = store_documents(chunks)
    except RuntimeError as error:
        print(f"\nINGESTION PAUSED: {error}")
        print("Your previously stored records have been preserved.")
        print("Run --ingest again when the Gemini quota is available.")
        return 0

    print("\nINGESTION SUMMARY")
    print(f"New chunks stored: {stored}")
    print("Prepared chunk file has been preserved.")
    print("Existing ChromaDB records have been preserved.")

    return stored


def main() -> None:
    parser = argparse.ArgumentParser(
        description="ApprovalMap MP RAG ingestion pipeline"
    )

    mode = parser.add_mutually_exclusive_group()
    mode.add_argument(
        "--prepare",
        action="store_true",
        help="Prepare chunks locally without Gemini",
    )
    mode.add_argument(
        "--ingest",
        action="store_true",
        help="Embed prepared chunks with Gemini and store in ChromaDB",
    )

    args = parser.parse_args()

    if args.ingest:
        ingest_prepared_chunks()
    else:
        prepare_chunks()


if __name__ == "__main__":
    main()
