from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv

from classifier_service import generate_response

load_dotenv()
app = FastAPI()

# Allow requests from the React/Vite frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.environ["REACT_SERVER"]],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RequestData(BaseModel):
    input: str


@app.post("/api/chat")
def chat(request: RequestData):
    try:
        output = generate_response(request.input)
        return {"output": output}
    except Exception:
            raise HTTPException(
                status_code=500,
                detail="Failed to generate a response",
            )

