import { Router } from "express";
import { DocumentController } from "../controllers/document.controller";
import { requireUser } from "../middleware/auth.middleware";
import { requireWorkspacePermission } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createTextDocumentSchema,
  documentIdParamsSchema
} from "../validators/document.validators";
import { workspaceIdParamsSchema } from "../validators/workspace.validators";

export const documentRoutes = Router({ mergeParams: true });
const controller = new DocumentController();

documentRoutes.use(requireUser);

documentRoutes.get(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  requireWorkspacePermission("document:read"),
  asyncHandler(controller.list.bind(controller))
);

documentRoutes.post(
  "/text",
  validate(workspaceIdParamsSchema, "params"),
  validate(createTextDocumentSchema),
  requireWorkspacePermission("document:upload"),
  asyncHandler(controller.createTextDocument.bind(controller))
);

documentRoutes.get(
  "/:documentId",
  validate(documentIdParamsSchema, "params"),
  requireWorkspacePermission("document:read"),
  asyncHandler(controller.get.bind(controller))
);