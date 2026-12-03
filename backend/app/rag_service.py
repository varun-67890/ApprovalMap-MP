
import re
import math
from functools import lru_cache
from collections import Counter

from backend.rag.document_loader import load_documents


STOP_WORDS = {
    "the", "is", "are", "was", "were", "what", "which", "how",
    "when", "where", "why", "who", "can", "could", "should",
    "would", "for", "and", "or", "of", "in", "on", "to", "a",
    "an", "do", "does", "with", "my", "i", "me", "it", "this",
    "that", "about", "from", "by", "be", "have", "has"
}


def tokenize(text):
    words = re.findall(r"[a-zA-Z0-9]{2,}", text.lower())
    return [word for word in words if word not in STOP_WORDS]


@lru_cache(maxsize=1)
def get_documents():
    print("Loading PDF documents...")
    return load_documents()


def retrieve_context(question, top_k=5):
    print("Searching documents using keywords...")

    documents = get_documents()

    if not documents:
        return "", []

    query_words = set(tokenize(question))

    if not query_words:
        return "", []

    scored_documents = []

    for document in documents:
        content = document.get("text", "")
        document_words = tokenize(content)

        if not document_words:
            continue

        word_counts = Counter(document_words)

        score = sum(
            (1 + math.log(1 + len(documents) / (1 + sum(
                1 for other in documents
                if word in set(tokenize(other.get("text", "")))
            )))) * word_counts[word]
            for word in query_words
            if word in word_counts
        )

        score = score / math.sqrt(len(document_words))

        if score > 0:
            scored_documents.append((score, document))

    scored_documents.sort(key=lambda item: item[0], reverse=True)

    selected = scored_documents[:top_k]

    if not selected:
        return "", []

    context_parts = []
    sources = []

    for score, document in selected:
        source = document.get("source", "Unknown source")
        page = document.get("page", "Unknown page")
        content = document.get("text", "")[:4500]

        context_parts.append(
            f"Source: {source}\n"
            f"Page: {page}\n"
            f"Content: {content}"
        )

        sources.append({
            "source": source,
            "page": page
        })

    return "\n\n".join(context_parts), sources
