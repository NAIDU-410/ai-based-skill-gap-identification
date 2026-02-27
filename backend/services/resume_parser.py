import fitz  # PyMuPDF
import re
from typing import List, Dict, Any

class ResumeParserService:
    @staticmethod
    def extract_text(file_path: str) -> str:
        text = ""
        with fitz.open(file_path) as doc:
            for page in doc:
                text += page.get_text()
        return text

    @staticmethod
    def clean_text(text: str) -> str:
        # Remove special characters and extra whitespace
        text = re.sub(r'[^\w\s]', ' ', text)
        text = re.sub(r'\s+', ' ', text)
        return text.strip().lower()

    @staticmethod
    def extract_skills(text: str, skill_library: List[str]) -> List[str]:
        found_skills = []
        # Simple keyword matching for now, can be upgraded to spaCy NER
        for skill in skill_library:
            if re.search(rf"\b{re.escape(skill.lower())}\b", text.lower()):
                found_skills.append(skill)
        return list(set(found_skills))

    @staticmethod
    def extract_experience(text: str) -> List[Dict]:
        # Mock logic for extracting experience blocks
        return [
            {"company": "Mock Corp", "role": "Full Stack Dev", "duration": "3 years"}
        ]

    def parse(self, file_path: str, skill_library: List[str]) -> Dict:
        raw_text = self.extract_text(file_path)
        cleaned = self.clean_text(raw_text)
        return {
            "name": "Extracted Name", # Result of NER
            "skills": self.extract_skills(cleaned, skill_library),
            "experience": self.extract_experience(cleaned),
            "education": "BS Computer Science", # Result of NER
            "summary": cleaned[:200] + "..."
        }

