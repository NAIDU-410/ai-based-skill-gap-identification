from typing import List

# Mock library of common tech skills
SKILL_LIBRARY = [
    "Python", "JavaScript", "React", "Node.js", "Docker", "AWS", 
    "Machine Learning", "Tailwind CSS", "PostgreSQL", "SQLAlchemy",
    "FastAPI", "Flask", "TypeScript", "Java", "C++", "Go", "Kubernetes",
    "Git", "REST API", "GraphQL", "Azure", "GCP", "Scikit-Learn", "PyTorch",
    "TensorFlow", "Pandas", "NumPy", "Matplotlib"
]

class SkillExtractor:
    @staticmethod
    def get_skills_from_text(text: str) -> List[str]:
        found = []
        text_lower = text.lower()
        for skill in SKILL_LIBRARY:
            if skill.lower() in text_lower:
                found.append(skill)
        return list(set(found))
