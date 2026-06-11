from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.routes.health import router as health_router
from src.routes.ingest import router as ingest_router
from src.routes.embeddings import router as embeddings_router
from src.routes.generation import router as generation_router
from src.utils.errors import WorkerError, worker_error_handler, unhandled_error_handler

app = FastAPI(
    title="NotelyAI AI Worker",
    version="1.0.0",
    description="FastAPI worker for ingestion, embeddings, summaries, and workspace Q&A.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(WorkerError, worker_error_handler)
app.add_exception_handler(Exception, unhandled_error_handler)

app.include_router(health_router)
app.include_router(ingest_router)
app.include_router(embeddings_router)
app.include_router(generation_router)