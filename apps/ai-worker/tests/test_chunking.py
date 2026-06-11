from src.services.chunking_service import ChunkingService


def test_chunking_returns_chunks():
    service = ChunkingService()
    text = " ".join(["word"] * 1200)

    chunks = service.chunk_text(text)

    assert len(chunks) >= 2
    assert chunks[0].token_count <= service.chunk_size