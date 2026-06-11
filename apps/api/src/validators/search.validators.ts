import { z } from "zod";

export const semanticSearchSchema = z.object({
  query: z.string().min(2).max(2000),
  topK: z.number().int().min(1).max(20).default(5),
  sourceTypes: z.array(z.enum(["document", "note"])).default(["document", "note"])
});