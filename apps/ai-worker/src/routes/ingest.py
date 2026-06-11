from fastapi import APIRouter
from src.models.ingest_models import IngestTextRequest, IngestTextResponse, ChunkEmbedding
from src.services.cleaning_service import CleaningService
from src.services.chunking_service import ChunkingService
from src.services.embedding_service import EmbeddingService

router = APIRouter(prefix="/ingest", tags=["ingestion"])

cleaning_service = CleaningService()
chunking_service = ChunkingService()
embedding_service = EmbeddingService()


@router.post("/text", response_model=IngestTextResponse)
def ingest_text(payload: IngestTextRequest):
    cleaned = cleaning_service.clean_text(payload.text)
    chunks = chunking_service.chunk_text(cleaned)
    embeddings = embedding_service.embed_texts([chunk.content for chunk in chunks])

    response_chunks: list[ChunkEmbedding] = []

    for index, chunk in enumerate(chunks):
        response_chunks.append(
            ChunkEmbedding(
                content=chunk.content,
                tokenCount=chunk.token_count,
                embedding=embeddings[index],
                embeddingModel=embedding_service.model_name,
                metadata={
                    "sourceType": payload.sourceType,
                    "sourceId": payload.sourceId,
                    "chunkIndex": index,
                    "startWord": chunk.start_word,
                    "endWord": chunk.end_word,
                },
            )
        )

    return IngestTextResponse(chunks=response_chunks)