
import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types


# Load Gemini API key
ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is missing from backend/.env")


# Initialize Gemini client
client = genai.Client(api_key=api_key)

MODEL = "gemini-3.5-flash-lite"


def generate_answer_stream(question, context):

    prompt = f"""
You are ApprovalMap AI, an assistant for entrepreneurs in Madhya Pradesh.

Answer questions about business registrations, licences, permissions,
compliance, government schemes and business policies.

Use the provided knowledge base context to answer accurately.

Rules:
1. Prioritize information from the provided context.
2. Do not invent fees, deadlines, documents or legal requirements.
3. If information is missing, clearly say that it needs verification.
4. Explain answers in simple, beginner-friendly language.
5. Mention relevant source document names and page numbers when available.
6. Remind users to verify important requirements with official authorities.
7. Give a direct answer before providing detailed explanations.

KNOWLEDGE BASE CONTEXT:
{context}

USER QUESTION:
{question}
"""

    print("Sending request to Gemini:", MODEL, flush=True)

    response = client.models.generate_content_stream(
        model=MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.2,
            max_output_tokens=1500,
        ),
    )

    received_text = False

    for chunk in response:
        if chunk.text:
            received_text = True
            yield chunk.text

    if not received_text:
        raise RuntimeError("Gemini returned an empty response.")


def generate_answer(question, context):
    return "".join(generate_answer_stream(question, context))
