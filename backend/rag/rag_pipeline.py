
from document_loader import load_documents
from text_splitter import split_documents
from embedding_model import create_embeddings
from retriever import store_documents


def build_knowledge_base():
    print("Step 1: Loading PDF documents...")

    documents = load_documents()

    if not documents:
        print("No PDF documents found!")
        return

    print("Pages loaded:", len(documents))

    print("\nStep 2: Splitting documents...")

    chunks = split_documents(documents)

    print("Chunks created:", len(chunks))

    print("\nStep 3: Creating embeddings...")

    texts = [chunk["text"] for chunk in chunks]
    embeddings = create_embeddings(texts)

    print("\nStep 4: Saving to ChromaDB...")

    store_documents(chunks, embeddings)

    print("\nKnowledge base created successfully!")


if __name__ == "__main__":
    build_knowledge_base()
