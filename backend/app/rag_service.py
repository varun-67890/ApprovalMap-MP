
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
def get_indexed_documents():
    print("Loading and indexing PDF documents...")

    documents = load_documents()
    indexed_documents = []
    document_frequency = Counter()

    for document in documents:
        content = document.get("text", "")
        words = tokenize(content)

        if not words:
            continue

        word_counts = Counter(words)

        indexed_documents.append({
            "document": document,
            "word_counts": word_counts,
            "length": len(words)
        })

        document_frequency.update(set(words))

    total_documents = len(indexed_documents)

    print(f"Indexed {total_documents} PDF pages.")

    return indexed_documents, document_frequency, total_documents


def retrieve_context(question, top_k=3):
    print("Searching indexed documents...")

    indexed_documents, document_frequency, total_documents = (
        get_indexed_documents()
    )

    if not indexed_documents:
        return "", []

    query_words = set(tokenize(question))

    if not query_words:
        return "", []

    scored_documents = []

    for item in indexed_documents:
        word_counts = item["word_counts"]
        length = item["length"]

        score = 0

        for word in query_words:
            frequency = word_counts.get(word, 0)

            if frequency:
                df = document_frequency[word]

                idf = math.log(
                    1 + total_documents / (1 + df)
                )

                score += (1 + math.log(frequency)) * idf

        score /= math.sqrt(length)

        if score > 0:
            scored_documents.append(
                (score, item["document"])
            )

    scored_documents.sort(
        key=lambda item: item[0],
        reverse=True
    )

    selected = scored_documents[:top_k]

    if not selected:
        return "", []

    context_parts = []
    sources = []

    for score, document in selected:
        source = document.get("source", "Unknown source")
        page = document.get("page", "Unknown page")
        content = document.get("text", "")[:3000]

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
