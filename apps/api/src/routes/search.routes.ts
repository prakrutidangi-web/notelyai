import { Router } from "express";
import { SearchController } from "../controllers/search.controller";
import { requireUser } from "../middleware/auth.middleware";
import { requireWorkspacePermission } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/asyncHandler";
import { semanticSearchSchema } from "../validators/search.validators";
import { workspaceIdParamsSchema } from "../validators/workspace.validators";

export const searchRoutes = Router({ mergeParams: true });
const controller = new SearchController();

searchRoutes.use(requireUser);

searchRoutes.post(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  validate(semanticSearchSchema),
  requireWorkspacePermission("search:run"),
  asyncHandler(controller.semanticSearch.bind(controller))
);