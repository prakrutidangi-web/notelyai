import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

type ValidationTarget = "body" | "params" | "query";

export function validate(schema: ZodSchema, target: ValidationTarget = "body") {
  return function validateRequest(req: Request, _res: Response, next: NextFunction) {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return next(
        ApiError.badRequest("Request validation failed", result.error.flatten())
      );
    }

    req[target] = result.data;
    return next();
  };
}