from fastapi import APIRouter
from src.models.generation_models import (
    SummaryRequest,
    SummaryResponse,
    AnswerRequest,
    AnswerResponse,
)
from src.services.generation_service import GenerationService

router = APIRouter(prefix="/generation", tags=["generation"])

generation_service = GenerationService()


@router.post("/summary", response_model=SummaryResponse)
def generate_summary(payload: SummaryRequest):
    result = generation_service.generate_summary(
        title=payload.title,
        chunks=[chunk.model_dump() for chunk in payload.chunks],
    )

    return SummaryResponse(
        summary=result["summary"],
        model=result["model"],
    )


@router.post("/answer", response_model=AnswerResponse)
def answer_question(payload: AnswerRequest):
    result = generation_service.answer_question(
        question=payload.question,
        chunks=[chunk.model_dump() for chunk in payload.chunks],
    )

    return AnswerResponse(
        answer=result["answer"],
        model=result["model"],
        confidenceScore=result["confidenceScore"],
    )