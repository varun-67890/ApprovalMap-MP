
import json

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from backend.app.rag_service import retrieve_context
from backend.app.gemini_client import generate_answer_stream


app = FastAPI(
    title="ApprovalMap MP API",
    description="AI-powered business compliance assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://approval-map-mp.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def home():
    return {"message": "ApprovalMap MP API is running!"}


@app.post("/chat")
def chat(request: ChatRequest):
    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    def generate():
        try:
            context, sources = retrieve_context(question)

            for text in generate_answer_stream(question, context):
                yield f"data: {json.dumps({'type': 'chunk', 'text': text})}\n\n"

            yield f"data: {json.dumps({'type': 'sources', 'sources': sources})}\n\n"

            yield "data: [DONE]\n\n"

        except Exception as error:
            print("Chat streaming error:", error)
            yield f"data: {json.dumps({'type': 'error', 'message': 'Unable to generate an answer. Please try again.'})}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        }
    )
