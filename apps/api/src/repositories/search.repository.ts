import { db } from "../config/db";

export class SearchRepository {
  async saveSearch(input: {
    workspaceId: string;
    userId: string;
    query: string;
    topK: number;
    resultCount: number;
    filters?: Record<string, unknown>;
  }) {
    await db.query(
      `
      INSERT INTO search_history (
        workspace_id,
        user_id,
        query,
        top_k,
        result_count,
        filters
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      `,
      [
        input.workspaceId,
        input.userId,
        input.query,
        input.topK,
        input.resultCount,
        JSON.stringify(input.filters ?? {})
      ]
    );
  }

  async saveAiQuery(input: {
    workspaceId: string;
    userId: string;
    question: string;
    answer: string;
    model: string;
    retrievedChunks: number;
    confidenceScore: number;
    sourceRefs: unknown[];
  }) {
    await db.query(
      `
      INSERT INTO ai_query_logs (
        workspace_id,
        user_id,
        question,
        answer,
        model,
        retrieved_chunks,
        confidence_score,
        source_refs
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `,
      [
        input.workspaceId,
        input.userId,
        input.question,
        input.answer,
        input.model,
        input.retrievedChunks,
        input.confidenceScore,
        JSON.stringify(input.sourceRefs)
      ]
    );
  }
}