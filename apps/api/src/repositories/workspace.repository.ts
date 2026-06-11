import { db } from "../config/db";
import type { WorkspaceRecord } from "../types/db";

export class WorkspaceRepository {
  async create(input: {
    name: string;
    description?: string;
    ownerId: string;
  }): Promise<WorkspaceRecord> {
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      const workspaceResult = await client.query<WorkspaceRecord>(
        `
        INSERT INTO workspaces (name, description, owner_id)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [input.name, input.description ?? null, input.ownerId]
      );

      const workspace = workspaceResult.rows[0];

      await client.query(
        `
        INSERT INTO workspace_members (workspace_id, user_id, role)
        VALUES ($1, $2, 'owner')
        `,
        [workspace.id, input.ownerId]
      );

      await client.query("COMMIT");

      return workspace;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async findById(id: string): Promise<WorkspaceRecord | null> {
    const result = await db.query<WorkspaceRecord>(
      `SELECT * FROM workspaces WHERE id = $1`,
      [id]
    );

    return result.rows[0] ?? null;
  }

  async listForUser(userId: string): Promise<WorkspaceRecord[]> {
    const result = await db.query<WorkspaceRecord>(
      `
      SELECT w.*
      FROM workspaces w
      INNER JOIN workspace_members wm ON wm.workspace_id = w.id
      WHERE wm.user_id = $1
      ORDER BY w.updated_at DESC
      `,
      [userId]
    );

    return result.rows;
  }
}