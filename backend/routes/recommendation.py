from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_recommendations():
    return [
        {"skill": "PostgreSQL", "course": "PostgreSQL for Beginners", "link": "https://example.com/pg"},
        {"skill": "Tailwind CSS", "course": "Modern CSS with Tailwind", "link": "https://example.com/tailwind"}
    ]
