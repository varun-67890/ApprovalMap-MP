
"""FastAPI application for ApprovalMap MP."""

import json
import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field, field_validator

from backend.app.rag_service import retrieve_context
from backend.app.gemini_client import generate_answer_stream


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


app = FastAPI(
    title="ApprovalMap MP API",
    description="AI-powered business compliance information assistant",
    version="2.1.0",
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
    question: str = Field(min_length=1, max_length=10000)

    @field_validator("question")
    @classmethod
    def validate_question(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Question cannot be empty.")

        return value


@app.get("/")
def home():
    return {
        "message": "ApprovalMap MP API is running!",
        "service": "ApprovalMap AI",
        "rag": "LangChain + Gemini + ChromaDB",
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "ApprovalMap MP API",
    }


@app.post("/chat")
def chat(request: ChatRequest):
    question = request.question

    def generate():
        try:
            logger.info("Received a chat request.")

            context, sources = retrieve_context(question)

            logger.info(
                "Retrieved %s unique source references.",
                len(sources),
            )

            for chunk in generate_answer_stream(question, context):
                payload = {
                    "type": "chunk",
                    "text": chunk,
                }

                yield (
                    f"data: {json.dumps(payload, ensure_ascii=False)}\n\n"
                )

            source_payload = {
                "type": "sources",
                "sources": sources,
            }

            yield (
                f"data: {json.dumps(source_payload, ensure_ascii=False)}\n\n"
            )

            yield "data: [DONE]\n\n"

        except Exception:
            logger.exception("ApprovalMap chat request failed.")

            error_payload = {
                "type": "error",
                "message": (
                    "Sorry, I could not process your question right now. "
                    "Please try again later."
                ),
            }

            yield (
                f"data: {json.dumps(error_payload, ensure_ascii=False)}\n\n"
            )

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )
