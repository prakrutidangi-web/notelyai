from src.services.generation_service import GenerationService


def test_fallback_answer_without_chunks():
    service = GenerationService()

    result = service.answer_question("What did we decide?", [])

    assert result["confidenceScore"] == 0.0
    assert "could not find" in result["answer"].lower()