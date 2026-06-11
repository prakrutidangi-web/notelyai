import { Router } from "express";
import { NoteController } from "../controllers/note.controller";
import { requireUser } from "../middleware/auth.middleware";
import { requireWorkspacePermission } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";
import { asyncHandler } from "../utils/asyncHandler";
import {
  createNoteSchema,
  listNotesQuerySchema,
  noteIdParamsSchema,
  updateNoteSchema
} from "../validators/note.validators";
import { workspaceIdParamsSchema } from "../validators/workspace.validators";

export const noteRoutes = Router({ mergeParams: true });
const controller = new NoteController();

noteRoutes.use(requireUser);

noteRoutes.get(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  validate(listNotesQuerySchema, "query"),
  requireWorkspacePermission("workspace:read"),
  asyncHandler(controller.list.bind(controller))
);

noteRoutes.post(
  "/",
  validate(workspaceIdParamsSchema, "params"),
  validate(createNoteSchema),
  requireWorkspacePermission("note:create"),
  asyncHandler(controller.create.bind(controller))
);

noteRoutes.get(
  "/:noteId",
  validate(noteIdParamsSchema, "params"),
  requireWorkspacePermission("workspace:read"),
  asyncHandler(controller.get.bind(controller))
);

noteRoutes.patch(
  "/:noteId",
  validate(noteIdParamsSchema, "params"),
  validate(updateNoteSchema),
  requireWorkspacePermission("note:update"),
  asyncHandler(controller.update.bind(controller))
);

noteRoutes.post(
  "/:noteId/archive",
  validate(noteIdParamsSchema, "params"),
  requireWorkspacePermission("note:update"),
  asyncHandler(controller.archive.bind(controller))
);

noteRoutes.delete(
  "/:noteId",
  validate(noteIdParamsSchema, "params"),
  requireWorkspacePermission("note:delete"),
  asyncHandler(controller.remove.bind(controller))
);