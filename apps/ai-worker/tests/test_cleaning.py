from src.services.cleaning_service import CleaningService


def test_clean_text_removes_extra_spacing():
    service = CleaningService()

    result = service.clean_text("Hello     world\n\n\nThis is   NotelyAI.")

    assert result == "Hello world\n\nThis is NotelyAI."