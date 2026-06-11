import { apiRequest } from "./client";
import type { ApiEnvelope, Note } from "../types/api";

export async function listNotes(workspaceId: string) {
  return apiRequest<ApiEnvelope<Note[]>>(`/workspaces/${workspaceId}/notes`);
}

export async function createNote(input: {
  workspaceId: string;
  title: string;
  content: string;
  tags: string[];
}) {
  return apiRequest<ApiEnvelope<Note>>(`/workspaces/${input.workspaceId}/notes`, {
    method: "POST",
    body: {
      title: input.title,
      content: input.content,
      tags: input.tags
    }
  });
}

export async function updateNote(input: {
  workspaceId: string;
  noteId: string;
  title?: string;
  content?: string;
  status?: "active" | "archived" | "deleted";
  tags?: string[];
}) {
  return apiRequest<ApiEnvelope<Note>>(
    `/workspaces/${input.workspaceId}/notes/${input.noteId}`,
    {
      method: "PATCH",
      body: {
        title: input.title,
        content: input.content,
        status: input.status,
        tags: input.tags
      }
    }
  );
}