import { Router } from "express";
import { WorkspaceController } from "../controllers/workspace.controller";
import { requireUser } from "../middleware/auth.middleware";
import { requireWorkspacePermission } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/asyncHandler";
import {
  askWorkspaceSchema,
  createWorkspaceSchema,
  workspaceIdParamsSchema
} from "../validators/workspace.validators";

export const workspaceRoutes = Router();
const controller = new WorkspaceController();

workspaceRoutes.use(requireUser);

workspaceRoutes.post(
  "/",
  validate(createWorkspaceSchema),
  asyncHandler(controller.create.bind(controller))
);

workspaceRoutes.get("/", asyncHandler(controller.list.bind(controller)));

workspaceRoutes.get(
  "/:workspaceId",
  validate(workspaceIdParamsSchema, "params"),
  requireWorkspacePermission("workspace:read"),
  asyncHandler(controller.get.bind(controller))
);

workspaceRoutes.post(
  "/:workspaceId/ask",
  validate(workspaceIdParamsSchema, "params"),
  validate(askWorkspaceSchema),
  requireWorkspacePermission("search:run"),
  asyncHandler(controller.ask.bind(controller))
);