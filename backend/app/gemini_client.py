
import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in backend/.env")

client = genai.Client(api_key=api_key)


def generate_answer_stream(question, context):
    prompt = f"""
You are ApprovalMap MP, an AI assistant for business compliance
in Madhya Pradesh, India.

Rules:
- Prioritize the provided context.
- Never invent government rules, fees or deadlines.
- Clearly identify missing information.
- Use simple language.
- Mention relevant authorities and official portals.
- Keep answers focused and useful.

CONTEXT:
{context}

QUESTION:
{question}
"""

    stream = client.models.generate_content_stream(
        model="gemini-3.5-flash-lite",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.2,
            max_output_tokens=600
        )
    )

    for chunk in stream:
        if chunk.text:
            yield chunk.text
