import type { WorkspaceRole } from "./roles";

export type UserRecord = {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  created_at: Date;
};

export type WorkspaceRecord = {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  created_at: Date;
  updated_at: Date;
};

export type WorkspaceMemberRecord = {
  id: string;
  workspace_id: string;
  user_id: string;
  role: WorkspaceRole;
  created_at: Date;
};

export type NoteRecord = {
  id: string;
  workspace_id: string;
  owner_id: string;
  title: string;
  content: string;
  status: "active" | "archived" | "deleted";
  created_at: Date;
  updated_at: Date;
};

export type DocumentRecord = {
  id: string;
  workspace_id: string;
  uploaded_by: string;
  title: string;
  original_filename: string | null;
  mime_type: string | null;
  size_bytes: number | null;
  status: "uploaded" | "processing" | "indexed" | "failed";
  raw_text: string | null;
  failure_reason: string | null;
  created_at: Date;
  updated_at: Date;
};

export type SearchChunkRecord = {
  source_type: "document" | "note";
  source_id: string;
  chunk_id: string;
  title: string;
  content: string;
  score: number;
};