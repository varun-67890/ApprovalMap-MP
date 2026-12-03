
import chromadb
from pathlib import Path

# Database storage location
DB_PATH = Path(__file__).parent / "vectorstore"

# Connect to ChromaDB
client = chromadb.PersistentClient(
    path=str(DB_PATH)
)

collection = client.get_or_create_collection(
    name="approvalmap_documents"
)


def store_documents(chunks, embeddings):
    for index, chunk in enumerate(chunks):
        collection.upsert(
            ids=[f"chunk_{index}"],
            documents=[chunk["text"]],
            embeddings=[embeddings[index].tolist()],
            metadatas=[{
                "source": chunk["source"],
                "page": chunk["page"]
            }]
        )

    print("Documents successfully stored in ChromaDB!")


def search_documents(query_embedding, top_k=5):
    results = collection.query(
        query_embeddings=[query_embedding.tolist()],
        n_results=top_k
    )

    return results
