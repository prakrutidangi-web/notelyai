from fastapi import APIRouter
from src.models.embedding_models import QueryEmbeddingRequest, QueryEmbeddingResponse
from src.services.embedding_service import EmbeddingService

router = APIRouter(prefix="/embeddings", tags=["embeddings"])

embedding_service = EmbeddingService()


@router.post("/query", response_model=QueryEmbeddingResponse)
def embed_query(payload: QueryEmbeddingRequest):
    embedding = embedding_service.embed_query(payload.query)

    return QueryEmbeddingResponse(
        embedding=embedding,
        embeddingModel=embedding_service.model_name,
    )