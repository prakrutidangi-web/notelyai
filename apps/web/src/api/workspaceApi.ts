import { apiRequest } from "./client";
import type { ApiEnvelope, AskResponse, Workspace } from "../types/api";

export const DEMO_WORKSPACE_ID =
  import.meta.env.VITE_DEMO_WORKSPACE_ID ??
  "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";

export async function listWorkspaces() {
  return apiRequest<ApiEnvelope<Workspace[]>>("/workspaces");
}

export async function askWorkspace(input: {
  workspaceId: string;
  question: string;
  topK: number;
}) {
  return apiRequest<AskResponse>(`/workspaces/${input.workspaceId}/ask`, {
    method: "POST",
    body: {
      question: input.question,
      topK: input.topK
    }
  });
}