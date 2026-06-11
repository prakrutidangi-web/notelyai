import type { WorkspaceRole } from "./roles";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
      };
      workspaceRole?: WorkspaceRole;
    }
  }
}

export {};