from dataclasses import dataclass
from src.config import get_settings


@dataclass(frozen=True)
class TextChunk:
    content: str
    token_count: int
    start_word: int
    end_word: int


class ChunkingService:
    def __init__(self) -> None:
        settings = get_settings()
        self.chunk_size = settings.chunk_size
        self.chunk_overlap = settings.chunk_overlap

    def chunk_text(self, text: str) -> list[TextChunk]:
        words = text.split()

        if not words:
            return []

        chunks: list[TextChunk] = []
        start = 0

        while start < len(words):
            end = min(start + self.chunk_size, len(words))
            content = " ".join(words[start:end])

            chunks.append(
                TextChunk(
                    content=content,
                    token_count=len(content.split()),
                    start_word=start,
                    end_word=end,
                )
            )

            if end == len(words):
                break

            start = max(end - self.chunk_overlap, start + 1)

        return chunks