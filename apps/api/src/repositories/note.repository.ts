import { db } from "../config/db";
import type { NoteRecord } from "../types/db";

export class NoteRepository {
  async create(input: {
    workspaceId: string;
    ownerId: string;
    title: string;
    content: string;
  }): Promise<NoteRecord> {
    const result = await db.query<NoteRecord>(
      `
      INSERT INTO notes (workspace_id, owner_id, title, content)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [input.workspaceId, input.ownerId, input.title, input.content]
    );

    return result.rows[0];
  }

  async findById(noteId: string, workspaceId: string): Promise<NoteRecord | null> {
    const result = await db.query<NoteRecord>(
      `
      SELECT *
      FROM notes
      WHERE id = $1
      AND workspace_id = $2
      AND status != 'deleted'
      `,
      [noteId, workspaceId]
    );

    return result.rows[0] ?? null;
  }

  async list(input: {
    workspaceId: string;
    q?: string;
    status?: "active" | "archived" | "deleted";
    limit: number;
    offset: number;
  }): Promise<NoteRecord[]> {
    const conditions = ["workspace_id = $1"];
    const values: unknown[] = [input.workspaceId];

    if (input.status) {
      values.push(input.status);
      conditions.push(`status = $${values.length}`);
    } else {
      conditions.push(`status != 'deleted'`);
    }

    if (input.q) {
      values.push(input.q);
      conditions.push(
        `to_tsvector('english', title || ' ' || content) @@ plainto_tsquery('english', $${values.length})`
      );
    }

    values.push(input.limit);
    const limitIndex = values.length;

    values.push(input.offset);
    const offsetIndex = values.length;

    const result = await db.query<NoteRecord>(
      `
      SELECT *
      FROM notes
      WHERE ${conditions.join(" AND ")}
      ORDER BY updated_at DESC
      LIMIT $${limitIndex}
      OFFSET $${offsetIndex}
      `,
      values
    );

    return result.rows;
  }

  async update(
    noteId: string,
    workspaceId: string,
    input: {
      title?: string;
      content?: string;
      status?: "active" | "archived" | "deleted";
    }
  ): Promise<NoteRecord | null> {
    const result = await db.query<NoteRecord>(
      `
      UPDATE notes
      SET
        title = COALESCE($3, title),
        content = COALESCE($4, content),
        status = COALESCE($5, status),
        updated_at = NOW()
      WHERE id = $1
      AND workspace_id = $2
      RETURNING *
      `,
      [noteId, workspaceId, input.title ?? null, input.content ?? null, input.status ?? null]
    );

    return result.rows[0] ?? null;
  }

  async replaceTags(noteId: string, workspaceId: string, tags: string[]) {
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      await client.query(`DELETE FROM note_tags WHERE note_id = $1`, [noteId]);

      for (const tag of tags) {
        const tagResult = await client.query<{ id: string }>(
          `
          INSERT INTO tags (workspace_id, name)
          VALUES ($1, $2)
          ON CONFLICT (workspace_id, name)
          DO UPDATE SET name = EXCLUDED.name
          RETURNING id
          `,
          [workspaceId, tag.trim().toLowerCase()]
        );

        await client.query(
          `
          INSERT INTO note_tags (note_id, tag_id)
          VALUES ($1, $2)
          ON CONFLICT DO NOTHING
          `,
          [noteId, tagResult.rows[0].id]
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
}