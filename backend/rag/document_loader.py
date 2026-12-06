"""Load ApprovalMap source files as LangChain Documents.

Supports PDFs (with OCR fallback), Markdown, JSON, and JSONL. Structured
records are kept as individual documents with searchable metadata.
"""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any

import pymupdf
from langchain_core.documents import Document

try:
    import pytesseract
    from PIL import Image
    from io import BytesIO

    _TESSERACT_EXE = Path(r"C:\Program Files\Tesseract-OCR\tesseract.exe")
    if _TESSERACT_EXE.exists():
        pytesseract.pytesseract.tesseract_cmd = str(_TESSERACT_EXE)
except ImportError:
    pytesseract = None
    Image = None
    BytesIO = None


RAG_FOLDER = Path(__file__).resolve().parent
DOCUMENTS_FOLDER = RAG_FOLDER / "documents"
SOURCE_DATA_FOLDER = RAG_FOLDER / "source_data"
MIN_TEXT_BEFORE_OCR = 50


_RECORD_LIST_KEYS = (
    "faqs",
    "items",
    "questions",
    "intents",
    "districts",
    "statewide_authorities",
    "role_templates",
    "glossary",
    "files",
)


def _safe_metadata_value(value: Any) -> str | int | float | bool:
    """Convert nested metadata to Chroma-compatible scalar values."""
    if isinstance(value, (str, int, float, bool)):
        return value
    if value is None:
        return ""
    return json.dumps(value, ensure_ascii=False, sort_keys=True)


def _record_text(record: dict[str, Any]) -> str:
    """Turn a structured record into readable, retrieval-friendly text."""
    if isinstance(record.get("text"), str) and record["text"].strip():
        return record["text"].strip()

    lines: list[str] = []
    preferred_order = (
        "faq_id", "id", "business_category", "category", "subcategory", "topic",
        "question", "question_en", "question_hi", "question_hinglish",
        "alternative_questions", "informal_variants", "simple_answer", "answer_en",
        "answer_hi", "answer_hinglish", "detailed_answer", "applicability_conditions",
        "required_documents", "application_steps", "responsible_authority",
        "official_portal", "official_application_links", "fees", "timeline",
        "validity", "renewal", "requirement_status", "answer_confidence",
        "official_sources", "sources", "related_faq_ids", "related_existing",
        "last_verified", "verification_flag", "why_asked", "determines", "options",
        "likely_follow_ups", "required_profile_question_ids", "rule_summary",
        "escalate_to",
    )

    ordered_keys = [key for key in preferred_order if key in record]
    ordered_keys.extend(key for key in record if key not in ordered_keys and key not in {"metadata"})

    for key in ordered_keys:
        value = record.get(key)
        if value in (None, "", [], {}):
            continue
        label = key.replace("_", " ").strip().capitalize()
        if isinstance(value, list):
            rendered = "\n".join(
                f"- {item}" if not isinstance(item, (dict, list))
                else f"- {json.dumps(item, ensure_ascii=False, sort_keys=True)}"
                for item in value
            )
            lines.append(f"{label}:\n{rendered}")
        elif isinstance(value, dict):
            lines.append(
                f"{label}: {json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True)}"
            )
        else:
            lines.append(f"{label}: {value}")

    return "\n\n".join(lines).strip()


def _extract_record_lists(data: Any) -> list[dict[str, Any]]:
    """Extract record arrays from the project's known JSON structures."""
    if isinstance(data, list):
        return [item for item in data if isinstance(item, dict)]

    if not isinstance(data, dict):
        return []

    records: list[dict[str, Any]] = []
    for key in _RECORD_LIST_KEYS:
        value = data.get(key)
        if isinstance(value, list):
            records.extend(item for item in value if isinstance(item, dict))

    if records:
        return records

    # Some knowledge files are a single rules/configuration object.
    return [data]


def _record_metadata(
    record: dict[str, Any], source: str, record_number: int
) -> dict[str, Any]:
    embedded = record.get("metadata")
    metadata: dict[str, Any] = {
        "source": source,
        "page": str(record.get("chunk_id") or record.get("id") or record.get("faq_id") or record_number),
        "source_type": "structured_data",
        "record_number": record_number,
    }

    if isinstance(embedded, dict):
        for key, value in embedded.items():
            if key not in {"source", "page"}:
                metadata[key] = _safe_metadata_value(value)

    field_map = {
        "id": "record_id",
        "faq_id": "faq_id",
        "chunk_id": "record_id",
        "type": "record_type",
        "business_category": "business_category",
        "category": "category",
        "subcategory": "subcategory",
        "topic": "topic",
        "requirement_status": "requirement_status",
        "answer_confidence": "answer_confidence",
        "lang": "language",
        "intent": "intent",
    }
    for source_key, target_key in field_map.items():
        if record.get(source_key) is not None:
            metadata[target_key] = _safe_metadata_value(record[source_key])

    # Keep the canonical question available as metadata for filtering/debugging.
    for question_key in ("question", "question_en", "question_hinglish", "question_hi"):
        if record.get(question_key):
            metadata["question"] = str(record[question_key])[:1000]
            break

    return metadata


def _load_json_file(path: Path) -> list[Document]:
    relative_source = path.relative_to(RAG_FOLDER).as_posix()
    documents: list[Document] = []

    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, json.JSONDecodeError) as error:
        print(f"Skipping unreadable JSON {path.name}: {error}")
        return documents

    records = _extract_record_lists(data)
    for index, record in enumerate(records, start=1):
        content = _record_text(record)
        if not content:
            continue
        metadata = _record_metadata(record, relative_source, index)
        metadata["document_type"] = "faq" if any(
            key in record for key in ("faq_id", "question", "question_en", "question_hinglish")
        ) else "knowledge_record"
        documents.append(Document(page_content=content, metadata=metadata))

    # Keep useful file-level guidance/configuration that sits beside record arrays
    # (for example profile-question logic and district-directory warnings).
    if isinstance(data, dict):
        record_keys = {
            key for key in _RECORD_LIST_KEYS
            if isinstance(data.get(key), list)
        }
        extras = {
            key: value for key, value in data.items()
            if key not in record_keys and key not in {"meta", "count"}
        }
        if extras:
            content = _record_text(extras)
            if content:
                documents.append(
                    Document(
                        page_content=content,
                        metadata={
                            "source": relative_source,
                            "page": "file-level-guidance",
                            "source_type": "structured_data",
                            "document_type": "knowledge_guidance",
                        },
                    )
                )

    return documents


def _load_jsonl_file(path: Path) -> list[Document]:
    relative_source = path.relative_to(RAG_FOLDER).as_posix()
    documents: list[Document] = []

    try:
        lines = path.read_text(encoding="utf-8-sig").splitlines()
    except OSError as error:
        print(f"Skipping unreadable JSONL {path.name}: {error}")
        return documents

    for line_number, line in enumerate(lines, start=1):
        if not line.strip():
            continue
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            print(f"Skipping invalid JSONL line {line_number} in {path.name}")
            continue
        if not isinstance(record, dict):
            continue

        content = _record_text(record)
        if not content:
            continue

        metadata = _record_metadata(record, relative_source, line_number)
        metadata["document_type"] = "faq" if (
            record.get("type") == "faq"
            or any(key in record for key in ("faq_id", "question", "question_en"))
        ) else "knowledge_record"
        documents.append(Document(page_content=content, metadata=metadata))

    return documents


def _ocr_page(page: pymupdf.Page) -> str:
    if pytesseract is None or Image is None or BytesIO is None:
        return ""

    try:
        pixmap = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
        image = Image.open(BytesIO(pixmap.tobytes("png")))
        return pytesseract.image_to_string(image).strip()
    except Exception as error:
        print(f"OCR skipped for page {page.number + 1}: {error}")
        return ""


def _load_pdf_file(path: Path) -> list[Document]:
    documents: list[Document] = []
    try:
        pdf = pymupdf.open(path)
    except Exception as error:
        print(f"Could not open PDF {path.name}: {error}")
        return documents

    with pdf:
        for page_number, page in enumerate(pdf, start=1):
            text = page.get_text("text").strip()
            if len(text) < MIN_TEXT_BEFORE_OCR:
                ocr_text = _ocr_page(page)
                if len(ocr_text) > len(text):
                    text = ocr_text

            if text:
                documents.append(
                    Document(
                        page_content=text,
                        metadata={
                            "source": path.name,
                            "page": page_number,
                            "source_type": "pdf",
                            "document_type": "official_document",
                        },
                    )
                )

    return documents


def _load_markdown_file(path: Path) -> list[Document]:
    try:
        text = path.read_text(encoding="utf-8-sig").strip()
    except OSError as error:
        print(f"Skipping unreadable Markdown {path.name}: {error}")
        return []

    if not text:
        return []

    return [
        Document(
            page_content=text,
            metadata={
                "source": path.relative_to(RAG_FOLDER).as_posix(),
                "page": 1,
                "source_type": "markdown",
                "document_type": "reference_guide",
            },
        )
    ]


def load_documents() -> list[Document]:
    """Load PDFs and all supported structured source data, removing exact duplicates."""
    documents: list[Document] = []

    if DOCUMENTS_FOLDER.exists():
        for path in sorted(DOCUMENTS_FOLDER.rglob("*.pdf")):
            documents.extend(_load_pdf_file(path))

    if SOURCE_DATA_FOLDER.exists():
        supported_files = sorted(
            path for path in SOURCE_DATA_FOLDER.rglob("*")
            if path.is_file() and path.suffix.lower() in {".json", ".jsonl", ".md", ".markdown"}
        )
        for path in supported_files:
            suffix = path.suffix.lower()
            if suffix == ".json":
                documents.extend(_load_json_file(path))
            elif suffix == ".jsonl":
                documents.extend(_load_jsonl_file(path))
            else:
                documents.extend(_load_markdown_file(path))

    unique_documents: list[Document] = []
    seen: set[str] = set()
    for document in documents:
        normalized = " ".join(document.page_content.split()).casefold()
        if not normalized:
            continue
        fingerprint = hashlib.sha256(normalized.encode("utf-8")).hexdigest()
        if fingerprint in seen:
            continue
        seen.add(fingerprint)
        unique_documents.append(document)

    print(f"PDF pages and structured records loaded: {len(documents)}")
    print(f"Unique documents after duplicate removal: {len(unique_documents)}")
    return unique_documents
