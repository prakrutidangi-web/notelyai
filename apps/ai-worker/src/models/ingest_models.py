from typing import Literal
from pydantic import BaseModel, Field


class IngestTextRequest(BaseModel):
    text: str = Field(min_length=1)
    sourceType: Literal["document", "note"]
    sourceId: str


class ChunkEmbedding(BaseModel):
    content: str
    tokenCount: int
    embedding: list[float]
    embeddingModel: str
    metadata: dict


class IngestTextResponse(BaseModel):
    chunks: list[ChunkEmbedding]