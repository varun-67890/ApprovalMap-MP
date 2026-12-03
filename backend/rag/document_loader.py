
import pymupdf
from pathlib import Path

DOCUMENTS_FOLDER = Path(__file__).parent / "documents"


def load_documents():
    documents = []

    for pdf_file in DOCUMENTS_FOLDER.glob("*.pdf"):
        pdf = pymupdf.open(pdf_file)

        for page_number, page in enumerate(pdf, start=1):
            text = page.get_text("text").strip()

            if text:
                documents.append({
                    "text": text,
                    "source": pdf_file.name,
                    "page": page_number
                })

        pdf.close()

    return documents
