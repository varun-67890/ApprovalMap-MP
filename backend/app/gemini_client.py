
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI


# Load environment variables from backend/.env
ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

api_key = os.getenv("OPENROUTER_API_KEY")

if not api_key:
    raise ValueError("OPENROUTER_API_KEY is missing from backend/.env")

client = OpenAI(
    api_key=api_key,
    base_url="https://openrouter.ai/api/v1",
    default_headers={
        "HTTP-Referer": "https://approval-map-mp.vercel.app",
        "X-OpenRouter-Title": "ApprovalMap MP",
    },
)

MODEL = "openrouter/free"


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

KNOWLEDGE BASE CONTEXT:
{context}

USER QUESTION:
{question}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.2,
        max_tokens=700,
        stream=True,
    )

    for chunk in response:
        if not chunk.choices:
            continue

        text = chunk.choices[0].delta.content

        if text:
            yield text


def generate_answer(question, context):
    return "".join(generate_answer_stream(question, context))
