import type { NextFunction, Request, Response } from "express";
import { logger } from "../utils/logger";

export function requestLoggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const startedAt = Date.now();

  res.on("finish", () => {
    logger.info(
      {
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        durationMs: Date.now() - startedAt,
        userId: req.user?.id ?? null
      },
      "HTTP request completed"
    );
  });

  next();
}