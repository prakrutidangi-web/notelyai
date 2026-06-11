import { Router } from "express";
import { SummaryController } from "../controllers/summary.controller";
import { requireUser } from "../middleware/auth.middleware";
import { requireWorkspacePermission } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/asyncHandler";
import { generateSummarySchema } from "../validators/summary.validators";
import { workspaceIdParamsSchema } from "../validators/workspace.validators";

export const summaryRoutes = Router({ mergeParams: true });
const controller = new SummaryController();

summaryRoutes.use(requireUser);

summaryRoutes.get(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  requireWorkspacePermission("workspace:read"),
  asyncHandler(controller.list.bind(controller))
);

summaryRoutes.post(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  validate(generateSummarySchema),
  requireWorkspacePermission("summary:generate"),
  asyncHandler(controller.generate.bind(controller))
);