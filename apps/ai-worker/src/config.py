from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "NotelyAI AI Worker"
    environment: str = "development"

    openai_api_key: str | None = None
    openai_embedding_model: str = "text-embedding-3-small"
    openai_summary_model: str = "gpt-4o-mini"
    openai_answer_model: str = "gpt-4o-mini"

    chunk_size: int = 900
    chunk_overlap: int = 120
    embedding_dimensions: int = 1536

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()