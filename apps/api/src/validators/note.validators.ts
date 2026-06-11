import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().min(2).max(220),
  content: z.string().min(1).max(50_000),
  tags: z.array(z.string().min(1).max(80)).default([])
});

export const updateNoteSchema = z.object({
  title: z.string().min(2).max(220).optional(),
  content: z.string().min(1).max(50_000).optional(),
  status: z.enum(["active", "archived", "deleted"]).optional(),
  tags: z.array(z.string().min(1).max(80)).optional()
});

export const noteIdParamsSchema = z.object({
  workspaceId: z.string().uuid(),
  noteId: z.string().uuid()
});

export const listNotesQuerySchema = z.object({
  q: z.string().optional(),
  status: z.enum(["active", "archived", "deleted"]).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),
  offset: z.coerce.number().int().min(0).default(0)
});