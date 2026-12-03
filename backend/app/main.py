from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.app.rag_service import retrieve_context
from backend.app.gemini_client import generate_answer


app = FastAPI(
    title="ApprovalMap MP API",
    description="AI-powered business compliance assistant",
    version="1.0.0"
)


# Allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "ApprovalMap MP API is running!"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    try:
        # Step 1: Retrieve relevant information
        context, sources = retrieve_context(question)

        # Step 2: Generate Gemini answer
        answer = generate_answer(question, context)

        # Step 3: Return response
        return {
            "question": question,
            "answer": answer,
            "sources": sources
        }

    except Exception as error:
        print("Chat error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to generate an answer. Please try again."
        )
