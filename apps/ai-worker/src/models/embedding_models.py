from pydantic import BaseModel, Field


class QueryEmbeddingRequest(BaseModel):
    query: str = Field(min_length=1)


class QueryEmbeddingResponse(BaseModel):
    embedding: list[float]
    embeddingModel: str