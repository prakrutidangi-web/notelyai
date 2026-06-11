from fastapi import Request
from fastapi.responses import JSONResponse


class WorkerError(Exception):
    def __init__(self, message: str, code: str = "WORKER_ERROR", status_code: int = 500):
        super().__init__(message)
        self.message = message
        self.code = code
        self.status_code = status_code


async def worker_error_handler(_: Request, exc: WorkerError):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": {
                "code": exc.code,
                "message": exc.message,
            }
        },
    )


async def unhandled_error_handler(_: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={
            "error": {
                "code": "INTERNAL_WORKER_ERROR",
                "message": str(exc),
            }
        },
    )