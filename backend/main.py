from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, resume, job, gap, recommendation
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI-Based Skill Gap Identification System")

# API Key Middleware
@app.middleware("http")
async def verify_api_key(request: Request, call_next):
    # Skip for root and docs if preferred, but here we cover everything
    if request.url.path in ["/", "/docs", "/openapi.json", "/favicon.ico"]:
        return await call_next(request)
        
    api_key = request.headers.get("X-API-KEY")
    expected_key = os.getenv("APP_API_KEY")
    
    if expected_key and api_key != expected_key:
        raise HTTPException(status_code=403, detail="Invalid API Key")
        
    return await call_next(request)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(resume.router, prefix="/resume", tags=["Resume"])
app.include_router(job.router, prefix="/job", tags=["Job"])
app.include_router(gap.router, prefix="/gap", tags=["Gap Analysis"])
app.include_router(recommendation.router, prefix="/recommendations", tags=["Recommendations"])

@app.get("/")
async def root():
    return {"message": "Welcome to the Skill Gap Identification API"}
