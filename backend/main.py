import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from huggingface_hub import InferenceClient
from pydantic import BaseModel


load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")

if not HF_TOKEN:
    raise RuntimeError(
        "HF_TOKEN is missing. Add it to your .env file."
    )


client = InferenceClient(
    api_key=HF_TOKEN
)


app = FastAPI(
    title="Rora API",
    description="Backend API for Rora AI assistant",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    messages: list


class ChatResponse(BaseModel):
    response: str


@app.get("/")
def home():
    return {
        "message": "Welcome to Rora!"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post(
    "/chat",
    response_model=ChatResponse
)
def chat(request: ChatRequest):

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=request.messages
    )

    return {
        "response": response.choices[0].message.content
    }