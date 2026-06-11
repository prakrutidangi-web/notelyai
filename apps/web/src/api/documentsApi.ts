import { apiRequest } from "./client";
import type { ApiEnvelope, DocumentRecord } from "../types/api";

export async function listDocuments(workspaceId: string) {
  return apiRequest<ApiEnvelope<DocumentRecord[]>>(
    `/workspaces/${workspaceId}/documents`
  );
}

export async function createTextDocument(input: {
  workspaceId: string;
  title: string;
  rawText: string;
}) {
  return apiRequest<ApiEnvelope<DocumentRecord>>(
    `/workspaces/${input.workspaceId}/documents/text`,
    {
      method: "POST",
      body: {
        title: input.title,
        rawText: input.rawText
      }
    }
  );
}