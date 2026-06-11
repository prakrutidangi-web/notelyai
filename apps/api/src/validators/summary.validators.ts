import { z } from "zod";

export const generateSummarySchema = z.object({
  sourceType: z.enum(["document", "note"]),
  documentId: z.string().uuid().optional(),
  noteId: z.string().uuid().optional()
}).refine(
  (data) =>
    (data.sourceType === "document" && data.documentId && !data.noteId) ||
    (data.sourceType === "note" && data.noteId && !data.documentId),
  {
    message: "Provide documentId for document summaries or noteId for note summaries"
  }
);