from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Session, create_engine
import os
from dotenv import load_dotenv

load_dotenv()

from routes import auth, profiles, mentorship, search, chat, activity, saved

app = FastAPI(
    title="MentorNet AI API",
    description="Intelligent Academic Networking & Mentorship Platform",
    version="1.0.0"
)

# Include Routers
app.include_router(auth.router)
app.include_router(profiles.router)
app.include_router(mentorship.router)
app.include_router(search.router)
app.include_router(chat.router)
app.include_router(activity.router)
app.include_router(saved.router)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Welcome to MentorNet AI API",
        "status": "operational",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
