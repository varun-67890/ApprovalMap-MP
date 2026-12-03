
import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load API key
ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(dotenv_path=ENV_PATH)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in backend/.env")

client = genai.Client(api_key=api_key)


def generate_answer(question, context):

    prompt = f"""
You are ApprovalMap MP, an AI assistant for business compliance
in Madhya Pradesh, India.

Instructions:
- Give direct, concise and useful answers.
- Prioritize the provided context.
- Never invent laws, fees, deadlines or requirements.
- Clearly mention when information is unavailable.
- Use simple language.
- Include relevant authorities and official portals.

CONTEXT:
{context}

QUESTION:
{question}

Keep the answer focused. Use headings and bullet points where useful.
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.2,
            max_output_tokens=600
        )
    )

    return response.text or "Sorry, I couldn't generate an answer. Please try again."
