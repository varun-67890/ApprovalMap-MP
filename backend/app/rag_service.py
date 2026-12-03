from backend.rag.embedding_model import create_embeddings
from backend.rag.retriever import search_documents


def retrieve_context(question, top_k=5):

    print("Creating question embedding...")

    query_embedding = create_embeddings([question])[0]

    print("Searching ChromaDB...")

    results = search_documents(
        query_embedding,
        top_k=top_k
    )

    documents = results.get("documents", [[]])[0]
    metadatas = results.get("metadatas", [[]])[0]

    if not documents:
        return "", []

    context_parts = []
    sources = []

    for index, document in enumerate(documents):

        metadata = metadatas[index] if index < len(metadatas) else {}

        source = metadata.get("source", "Unknown source")
        page = metadata.get("page", "Unknown page")

        context_parts.append(
            f"Source: {source}\n"
            f"Page: {page}\n"
            f"Content: {document}"
        )

        sources.append({
            "source": source,
            "page": page
        })

    context = "\n\n".join(context_parts)

    return context, sources
