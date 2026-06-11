export type Workspace = {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  created_at: string;
  updated_at: string;
};

export type Note = {
  id: string;
  workspace_id: string;
  owner_id: string;
  title: string;
  content: string;
  status: "active" | "archived" | "deleted";
  created_at: string;
  updated_at: string;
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
  created_at: string;
  updated_at: string;
};

export type Summary = {
  id: string;
  workspace_id: string;
  source_type: "document" | "note";
  document_id: string | null;
  note_id: string | null;
  requested_by: string;
  summary_text: string;
  source_chunk_ids: string[];
  model: string;
  version: number;
  created_at: string;
};

export type SearchResult = {
  source_type: "document" | "note";
  source_id: string;
  chunk_id: string;
  title: string;
  content: string;
  score: number;
};

export type AskSource = {
  sourceType: "document" | "note";
  sourceId: string;
  chunkId: string;
  title: string;
  score: number;
};

export type AskResponse = {
  answer: string;
  sources: AskSource[];
  model: string;
  retrievedChunks: number;
  confidenceScore: number;
};

export type ApiEnvelope<T> = {
  data: T;
};