from sentence_transformers import SentenceTransformer, util
import torch
from typing import List, Tuple

class EmbeddingModel:
    def __init__(self, model_name: str = 'all-MiniLM-L6-v2'):
        self.model = SentenceTransformer(model_name)

    def get_embeddings(self, texts: List[str]):
        return self.model.encode(texts, convert_to_tensor=True)

    def find_matches(self, source_skills: List[str], target_skills: List[str], threshold: float = 0.7) -> List[Tuple[str, str, float]]:
        """
        Finds semantic matches between two lists of skills.
        Returns: List of (source_skill, target_skill, score)
        """
        if not source_skills or not target_skills:
            return []

        source_embeddings = self.model.encode(source_skills, convert_to_tensor=True)
        target_embeddings = self.model.encode(target_skills, convert_to_tensor=True)

        cosine_scores = util.cos_sim(source_embeddings, target_embeddings)
        
        matches = []
        for i in range(len(source_skills)):
            for j in range(len(target_skills)):
                score = cosine_scores[i][j].item()
                if score >= threshold:
                    matches.append((source_skills[i], target_skills[j], score))
        
        return matches
