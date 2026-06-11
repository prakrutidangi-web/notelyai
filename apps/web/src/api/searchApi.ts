import { apiRequest } from "./client";
import type { SearchResult } from "../types/api";

export async function semanticSearch(input: {
  workspaceId: string;
  query: string;
  topK: number;
  sourceTypes: Array<"document" | "note">;
}) {
  return apiRequest<{
    query: string;
    results: SearchResult[];
  }>(`/workspaces/${input.workspaceId}/search`, {
    method: "POST",
    body: {
      query: input.query,
      topK: input.topK,
      sourceTypes: input.sourceTypes
    }
  });
}