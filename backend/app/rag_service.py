
"""Retrieve and format grounded knowledge for ApprovalMap AI."""

from functools import lru_cache

from backend.rag.retriever import get_retriever


DEFAULT_TOP_K = 5


@lru_cache(maxsize=1)
def _get_cached_retriever():
    """Cache the default LangChain retriever."""
    return get_retriever(top_k=DEFAULT_TOP_K)


def retrieve_context(
    question: str,
    top_k: int = DEFAULT_TOP_K,
) -> tuple[str, list[dict]]:
    """Return relevant knowledge-base context and unique source references."""

    question = question.strip()

    if not question:
        return "", []

    if top_k < 1:
        raise ValueError("top_k must be at least 1.")

    retriever = (
        _get_cached_retriever()
        if top_k == DEFAULT_TOP_K
        else get_retriever(top_k=top_k)
    )

    documents = retriever.invoke(question)

    context_parts = []
    sources = []
    seen_sources = set()

    for document in documents:
        metadata = document.metadata or {}

        source = metadata.get("source", "Unknown source")
        page = metadata.get("page", "Unknown page")

        context_parts.append(
            f"SOURCE DOCUMENT: {source}\n"
            f"PAGE NUMBER: {page}\n"
            f"CONTENT:\n{document.page_content}"
        )

        source_key = (str(source), str(page))

        if source_key not in seen_sources:
            sources.append({
                "source": source,
                "page": page,
            })
            seen_sources.add(source_key)

    return "\n\n---\n\n".join(context_parts), sources
