from typing import List, Dict

class GapEngine:
    @staticmethod
    def calculate_gap(resume_skills: List[str], jd_skills: List[str]) -> Dict:
        resume_set = set(s.lower() for s in resume_skills)
        jd_set = set(s.lower() for s in jd_skills)

        matched = list(resume_set.intersection(jd_set))
        missing = list(jd_set - resume_set)
        
        match_percentage = 0
        if jd_set:
            match_percentage = round((len(matched) / len(jd_set)) * 100, 2)

        return {
            "matched_skills": [s.capitalize() for s in matched],
            "missing_skills": [s.capitalize() for s in missing],
            "match_percentage": match_percentage
        }
