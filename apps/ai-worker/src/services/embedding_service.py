import hashlib
import math
from openai import OpenAI
from src.config import get_settings


class EmbeddingService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.client = (
            OpenAI(api_key=self.settings.openai_api_key)
            if self._has_valid_openai_key()
            else None
        )

    def _has_valid_openai_key(self) -> bool:
        key = self.settings.openai_api_key
        return bool(key and key.strip() and not key.startswith("replace_with"))

    def _deterministic_embedding(self, text: str) -> list[float]:
        """
        Local fallback so the project runs without billing/API keys.
        Keeps vector size compatible with PostgreSQL VECTOR(1536).
        """
        dimensions = self.settings.embedding_dimensions
        vector = [0.0] * dimensions

        tokens = text.lower().split()
        for token in tokens:
            digest = hashlib.sha256(token.encode("utf-8")).digest()
            index = int.from_bytes(digest[:4], "big") % dimensions
            sign = 1.0 if digest[4] % 2 == 0 else -1.0
            vector[index] += sign

        norm = math.sqrt(sum(value * value for value in vector)) or 1.0
        return [value / norm for value in vector]

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        if not texts:
            return []

        if not self.client:
            return [self._deterministic_embedding(text) for text in texts]

        response = self.client.embeddings.create(
            model=self.settings.openai_embedding_model,
            input=texts,
        )

        return [item.embedding for item in response.data]

    def embed_query(self, query: str) -> list[float]:
        return self.embed_texts([query])[0]

    @property
    def model_name(self) -> str:
        return self.settings.openai_embedding_model