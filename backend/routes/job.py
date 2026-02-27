from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class JobDescription(BaseModel):
    text: str

@router.get("/")
async def get_jobs():
    return [
        {
            "id": 1,
            "company": "Acme Corp",
            "title": "Senior Product Manager, Core Platform",
            "location": "San Francisco, CA",
            "exp": "5-8 years",
            "type": "Series B",
            "salary": "$140K–$165K",
            "skills": ["Product Strategy", "User Research", "Data Analytics"]
        },
        {
            "id": 2,
            "company": "TechFlow Inc",
            "title": "Director of Product",
            "location": "Remote",
            "exp": "6-10 years",
            "type": "Series C",
            "salary": "$160K–$200K",
            "skills": ["Strategy", "Scaling", "Leadership"]
        },
        {
            "id": 3,
            "company": "NovaBuild",
            "title": "Head of Product — B2B SaaS",
            "location": "New York, NY",
            "exp": "7+ years",
            "type": "Growth",
            "salary": "$150K–$185K",
            "skills": ["B2B SaaS", "Roadmapping", "Stakeholder Mgmt"]
        }
    ]

@router.post("/analyze")
async def analyze_job(job: JobDescription):
    return {"extracted_skills": ["PostgreSQL", "Tailwind CSS", "Docker"]}
