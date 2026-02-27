import google.generativeai as genai
import os
import json
from typing import List, Dict
from dotenv import load_dotenv

load_dotenv()

class AIService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel('gemini-1.5-flash')
        else:
            self.model = None

    async def extract_skills(self, text: str) -> List[str]:
        if not self.model:
            return ["Python", "FastAPI"] # Fallback
        
        prompt = f"""
        Extract a comprehensive list of technical and soft skills from the following resume text. 
        Return the result as a JSON array of strings.
        
        Resume Text:
        {text[:5000]} # Limit text length
        """
        
        try:
            response = self.model.generate_content(prompt)
            # Find JSON in response
            content = response.text
            start = content.find('[')
            end = content.rfind(']') + 1
            if start != -1 and end != -1:
                return json.loads(content[start:end])
            return []
        except Exception as e:
            print(f"Error extracting skills: {e}")
            return []

    async def analyze_gap(self, resume_text: str, job_description: str) -> Dict:
        if not self.model:
            return {
                "match_percentage": 0,
                "matched_skills": [],
                "missing_skills": [],
                "recommendations": "No AI key configured."
            }

        prompt = f"""
        Analyze the gap between this resume and the job description.
        Return a JSON object with:
        - match_percentage (number)
        - matched_skills (list of strings)
        - missing_skills (list of strings)
        - recommendations (string)
        
        Resume:
        {resume_text[:2000]}
        
        Job Description:
        {job_description[:2000]}
        """

        try:
            response = self.model.generate_content(prompt)
            content = response.text
            start = content.find('{{')
            end = content.rfind('}}') + 1
            if start == -1: # Try single brace if double failed or was typo in my thought
                start = content.find('{')
                end = content.rfind('}') + 1
            
            if start != -1 and end != -1:
                return json.loads(content[start:end])
            return {}
        except Exception as e:
            print(f"Error analyzing gap: {e}")
            return {}
