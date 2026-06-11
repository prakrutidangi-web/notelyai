import { db } from "../config/db";
import type { SearchChunkRecord } from "../types/db";

function toVectorLiteral(values: number[]): string {
  return `[${values.join(",")}]`;
}

export class ChunkRepository {
  async replaceDocumentChunks(input: {
    documentId: string;
    workspaceId: string;
    chunks: Array<{
      content: string;
      tokenCount: number;
      embedding: number[];
      embeddingModel: string;
      metadata?: Record<string, unknown>;
    }>;
  }) {
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      await client.query(`DELETE FROM document_chunks WHERE document_id = $1`, [
        input.documentId
      ]);

      for (let index = 0; index < input.chunks.length; index++) {
        const chunk = input.chunks[index];

        await client.query(
          `
          INSERT INTO document_chunks (
            document_id,
            workspace_id,
            chunk_index,
            content,
            token_count,
            embedding,
            embedding_model,
            metadata
          )
          VALUES ($1, $2, $3, $4, $5, $6::vector, $7, $8)
          `,
          [
            input.documentId,
            input.workspaceId,
            index,
            chunk.content,
            chunk.tokenCount,
            toVectorLiteral(chunk.embedding),
            chunk.embeddingModel,
            JSON.stringify(chunk.metadata ?? {})
          ]
        );
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async replaceNoteChunks(input: {
    noteId: string;
    workspaceId: string;
    chunks: Array<{
      content: string;
      tokenCount: number;
      embedding: number[];
      embeddingModel: string;
      metadata?: Record<string, unknown>;
    }>;
  }) {
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      await client.query(`DELETE FROM note_chunks WHERE note_id = $1`, [input.noteId]);

      for (let index = 0; index < input.chunks.length; index++) {
        const chunk = input.chunks[index];

        await client.query(
          `
          INSERT INTO note_chunks (
            note_id,
            workspace_id,
            chunk_index,
            content,
            token_count,
            embedding,
            embedding_model,
            metadata
          )
          VALUES ($1, $2, $3, $4, $5, $6::vector, $7, $8)
          `,
          [
            input.noteId,
            input.workspaceId,
            index,
            chunk.content,
            chunk.tokenCount,
            toVectorLiteral(chunk.embedding),
            chunk.embeddingModel,
            JSON.stringify(chunk.metadata ?? {})
          ]
        );
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async semanticSearch(input: {
    workspaceId: string;
    embedding: number[];
    topK: number;
    sourceTypes: Array<"document" | "note">;
  }): Promise<SearchChunkRecord[]> {
    const queryVector = toVectorLiteral(input.embedding);
    const queries: string[] = [];
    const values: unknown[] = [input.workspaceId, queryVector, input.topK];

    if (input.sourceTypes.includes("document")) {
      queries.push(`
        SELECT
          'document' AS source_type,
          d.id AS source_id,
          dc.id AS chunk_id,
          d.title AS title,
          dc.content AS content,
          1 - (dc.embedding <=> $2::vector) AS score
        FROM document_chunks dc
        INNER JOIN documents d ON d.id = dc.document_id
        WHERE dc.workspace_id = $1
      `);
    }

    if (input.sourceTypes.includes("note")) {
      queries.push(`
        SELECT
          'note' AS source_type,
          n.id AS source_id,
          nc.id AS chunk_id,
          n.title AS title,
          nc.content AS content,
          1 - (nc.embedding <=> $2::vector) AS score
        FROM note_chunks nc
        INNER JOIN notes n ON n.id = nc.note_id
        WHERE nc.workspace_id = $1
        AND n.status != 'deleted'
      `);
    }

    const result = await db.query<SearchChunkRecord>(
      `
      SELECT *
      FROM (
        ${queries.join(" UNION ALL ")}
      ) combined
      ORDER BY score DESC
      LIMIT $3
      `,
      values
    );

    return result.rows;
  }

  async getDocumentChunks(documentId: string, workspaceId: string) {
    const result = await db.query<{
      id: string;
      content: string;
      chunk_index: number;
    }>(
      `
      SELECT id, content, chunk_index
      FROM document_chunks
      WHERE document_id = $1
      AND workspace_id = $2
      ORDER BY chunk_index ASC
      `,
      [documentId, workspaceId]
    );

    return result.rows;
  }

  async getNoteChunks(noteId: string, workspaceId: string) {
    const result = await db.query<{
      id: string;
      content: string;
      chunk_index: number;
    }>(
      `
      SELECT id, content, chunk_index
      FROM note_chunks
      WHERE note_id = $1
      AND workspace_id = $2
      ORDER BY chunk_index ASC
      `,
      [noteId, workspaceId]
    );

    return result.rows;
  }
}