import { db } from "../config/db";

export class SummaryRepository {
  async create(input: {
    workspaceId: string;
    requestedBy: string;
    sourceType: "document" | "note";
    documentId?: string;
    noteId?: string;
    summaryText: string;
    sourceChunkIds: string[];
    model: string;
  }) {
    const result = await db.query(
      `
      INSERT INTO summaries (
        workspace_id,
        source_type,
        document_id,
        note_id,
        requested_by,
        summary_text,
        source_chunk_ids,
        model
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
      `,
      [
        input.workspaceId,
        input.sourceType,
        input.documentId ?? null,
        input.noteId ?? null,
        input.requestedBy,
        input.summaryText,
        input.sourceChunkIds,
        input.model
      ]
    );

    return result.rows[0];
  }

  async listForWorkspace(workspaceId: string) {
    const result = await db.query(
      `
      SELECT *
      FROM summaries
      WHERE workspace_id = $1
      ORDER BY created_at DESC
      `,
      [workspaceId]
    );

    return result.rows;
  }
}