from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import shutil
from services.resume_parser import ResumeParserService
from services.ai_service import AIService
from typing import List

router = APIRouter()
parser = ResumeParserService()
ai_service = AIService()

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")

    # Temp save file
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        # Extract text
        raw_text = parser.extract_text(temp_path)
        
        # Use AI to extract skills
        skills = await ai_service.extract_skills(raw_text)
        
        # Basic parsing for other fields (mocked for now)
        parsed_data = parser.parse(temp_path, [])
        parsed_data["skills"] = skills

        return {
            "filename": file.filename,
            "status": "success",
            "data": parsed_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)
