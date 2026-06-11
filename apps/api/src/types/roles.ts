export type WorkspaceRole = "owner" | "admin" | "editor" | "viewer";

export type WorkspaceAction =
  | "workspace:read"
  | "workspace:update"
  | "note:create"
  | "note:update"
  | "note:delete"
  | "document:upload"
  | "document:read"
  | "summary:generate"
  | "search:run"
  | "analytics:read";

export const ROLE_PERMISSIONS: Record<WorkspaceRole, WorkspaceAction[]> = {
  owner: [
    "workspace:read",
    "workspace:update",
    "note:create",
    "note:update",
    "note:delete",
    "document:upload",
    "document:read",
    "summary:generate",
    "search:run",
    "analytics:read"
  ],
  admin: [
    "workspace:read",
    "workspace:update",
    "note:create",
    "note:update",
    "note:delete",
    "document:upload",
    "document:read",
    "summary:generate",
    "search:run",
    "analytics:read"
  ],
  editor: [
    "workspace:read",
    "note:create",
    "note:update",
    "document:upload",
    "document:read",
    "summary:generate",
    "search:run"
  ],
  viewer: ["workspace:read", "document:read", "search:run"]
};