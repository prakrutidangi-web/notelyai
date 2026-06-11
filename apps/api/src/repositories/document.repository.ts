import { db } from "../config/db";
import type { DocumentRecord } from "../types/db";

export class DocumentRepository {
  async createTextDocument(input: {
    workspaceId: string;
    uploadedBy: string;
    title: string;
    rawText: string;
  }): Promise<DocumentRecord> {
    const result = await db.query<DocumentRecord>(
      `
      INSERT INTO documents (
        workspace_id,
        uploaded_by,
        title,
        original_filename,
        mime_type,
        size_bytes,
        status,
        raw_text
      )
      VALUES ($1, $2, $3, $4, $5, $6, 'uploaded', $7)
      RETURNING *
      `,
      [
        input.workspaceId,
        input.uploadedBy,
        input.title,
        `${input.title}.txt`,
        "text/plain",
        Buffer.byteLength(input.rawText, "utf8"),
        input.rawText
      ]
    );

    return result.rows[0];
  }

  async findById(documentId: string, workspaceId: string): Promise<DocumentRecord | null> {
    const result = await db.query<DocumentRecord>(
      `
      SELECT *
      FROM documents
      WHERE id = $1
      AND workspace_id = $2
      `,
      [documentId, workspaceId]
    );

    return result.rows[0] ?? null;
  }

  async list(workspaceId: string): Promise<DocumentRecord[]> {
    const result = await db.query<DocumentRecord>(
      `
      SELECT *
      FROM documents
      WHERE workspace_id = $1
      ORDER BY created_at DESC
      `,
      [workspaceId]
    );

    return result.rows;
  }

  async updateStatus(input: {
    documentId: string;
    status: "uploaded" | "processing" | "indexed" | "failed";
    failureReason?: string;
  }) {
    await db.query(
      `
      UPDATE documents
      SET status = $2,
          failure_reason = $3,
          updated_at = NOW()
      WHERE id = $1
      `,
      [input.documentId, input.status, input.failureReason ?? null]
    );
  }
}