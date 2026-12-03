import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Locate backend/.env explicitly
ENV_PATH = Path(__file__).resolve().parents[1] / ".env"

load_dotenv(dotenv_path=ENV_PATH)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in backend/.env")

client = genai.Client(api_key=api_key)


def generate_answer(question, context):

    prompt = f"""
You are ApprovalMap MP, an AI assistant helping entrepreneurs
understand business registrations, licenses, permissions,
and compliance requirements in Madhya Pradesh, India.

Rules:
1. Prioritize the provided context.
2. Never invent government rules, fees, or deadlines.
3. If information is missing, clearly say so.
4. Explain in simple language.
5. Mention relevant authorities and official portals.

CONTEXT:
{context}

USER QUESTION:
{question}
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text

