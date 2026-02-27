from fastapi import APIRouter

router = APIRouter()

@router.get("/analyze")
async def analyze_gap():
    return {
        "matched_skills": ["Python", "FastAPI"],
        "missing_skills": ["PostgreSQL", "Tailwind CSS"],
        "match_percentage": 50
    }
