export type ApiResponse<T> = {
  data: T;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  limit: number;
  offset: number;
};

export type SourceReference = {
  sourceType: "document" | "note";
  sourceId: string;
  chunkId: string;
  title: string;
  score: number;
};