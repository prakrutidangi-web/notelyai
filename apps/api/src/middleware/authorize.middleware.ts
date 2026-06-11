import type { NextFunction, Request, Response } from "express";
import { db } from "../config/db";
import { ApiError } from "../utils/ApiError";
import { ROLE_PERMISSIONS, WorkspaceAction, WorkspaceRole } from "../types/roles";

export function requireWorkspacePermission(action: WorkspaceAction) {
  return async function authorize(req: Request, _res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      const workspaceId = req.params.workspaceId || req.body.workspaceId;

      if (!userId) {
        return next(ApiError.unauthorized());
      }

      if (!workspaceId) {
        return next(ApiError.badRequest("workspaceId is required for authorization"));
      }

      const result = await db.query<{ role: WorkspaceRole }>(
        `
        SELECT role
        FROM workspace_members
        WHERE workspace_id = $1
        AND user_id = $2
        LIMIT 1
        `,
        [workspaceId, userId]
      );

      const role = result.rows[0]?.role;

      if (!role) {
        return next(ApiError.forbidden("User is not a member of this workspace"));
      }

      const permissions = ROLE_PERMISSIONS[role];

      if (!permissions.includes(action)) {
        return next(ApiError.forbidden(`Role '${role}' cannot perform '${action}'`));
      }

      req.workspaceRole = role;
      return next();
    } catch (error) {
      return next(error);
    }
  };
}