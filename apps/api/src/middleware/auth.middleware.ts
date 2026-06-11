import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";

export function requireUser(req: Request, _res: Response, next: NextFunction) {
  const userId = req.header("x-user-id");

  if (!userId) {
    return next(ApiError.unauthorized("Missing x-user-id header"));
  }

  req.user = { id: userId };
  return next();
}