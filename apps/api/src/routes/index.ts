import { Router } from "express";
import { workspaceRoutes } from "./workspace.routes";
import { noteRoutes } from "./note.routes";
import { documentRoutes } from "./document.routes";
import { searchRoutes } from "./search.routes";
import { summaryRoutes } from "./summary.routes";

export const apiRoutes = Router();

apiRoutes.use("/workspaces", workspaceRoutes);
apiRoutes.use("/workspaces/:workspaceId/notes", noteRoutes);
apiRoutes.use("/workspaces/:workspaceId/documents", documentRoutes);
apiRoutes.use("/workspaces/:workspaceId/search", searchRoutes);
apiRoutes.use("/workspaces/:workspaceId/summaries", summaryRoutes);