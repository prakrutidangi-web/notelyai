import { z } from "zod";

export const createTextDocumentSchema = z.object({
  title: z.string().min(2).max(220),
  rawText: z.string().min(10).max(200_000)
});

export const documentIdParamsSchema = z.object({
  workspaceId: z.string().uuid(),
  documentId: z.string().uuid()
});