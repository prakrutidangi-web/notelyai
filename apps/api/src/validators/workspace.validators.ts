import { z } from "zod";

export const workspaceIdParamsSchema = z.object({
  workspaceId: z.string().uuid()
});

export const createWorkspaceSchema = z.object({
  name: z.string().min(2).max(160),
  description: z.string().max(1000).optional()
});

export const askWorkspaceSchema = z.object({
  question: z.string().min(5).max(2000),
  topK: z.number().int().min(1).max(12).default(5)
});