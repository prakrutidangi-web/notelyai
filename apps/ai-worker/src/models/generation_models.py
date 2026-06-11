from pydantic import BaseModel, Field


class SourceChunk(BaseModel):
    id: str
    content: str


class SummaryRequest(BaseModel):
    title: str = Field(min_length=1)
    chunks: list[SourceChunk]


class SummaryResponse(BaseModel):
    summary: str
    model: str


class AnswerChunk(BaseModel):
    chunkId: str
    title: str
    content: str
    score: float
    sourceType: str
    sourceId: str


class AnswerRequest(BaseModel):
    question: str = Field(min_length=1)
    chunks: list[AnswerChunk]


class AnswerResponse(BaseModel):
    answer: str
    model: str
    confidenceScore: float