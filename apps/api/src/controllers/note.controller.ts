import type { Request, Response } from "express";
import { NoteService } from "../services/note.service";

const noteService = new NoteService();

export class NoteController {
  async create(req: Request, res: Response) {
    const note = await noteService.createNote({
      workspaceId: req.params.workspaceId,
      ownerId: req.user!.id,
      title: req.body.title,
      content: req.body.content,
      tags: req.body.tags
    });

    res.status(201).json({ data: note });
  }

  async list(req: Request, res: Response) {
    const notes = await noteService.listNotes({
      workspaceId: req.params.workspaceId,
      q: req.query.q as string | undefined,
      status: req.query.status as "active" | "archived" | "deleted" | undefined,
      limit: Number(req.query.limit),
      offset: Number(req.query.offset)
    });

    res.json({ data: notes });
  }

  async get(req: Request, res: Response) {
    const note = await noteService.getNote(req.params.noteId, req.params.workspaceId);
    res.json({ data: note });
  }

  async update(req: Request, res: Response) {
    const note = await noteService.updateNote({
      workspaceId: req.params.workspaceId,
      noteId: req.params.noteId,
      title: req.body.title,
      content: req.body.content,
      status: req.body.status,
      tags: req.body.tags
    });

    res.json({ data: note });
  }

  async archive(req: Request, res: Response) {
    const note = await noteService.updateNote({
      workspaceId: req.params.workspaceId,
      noteId: req.params.noteId,
      status: "archived"
    });

    res.json({ data: note });
  }

  async remove(req: Request, res: Response) {
    const note = await noteService.updateNote({
      workspaceId: req.params.workspaceId,
      noteId: req.params.noteId,
      status: "deleted"
    });

    res.json({ data: note });
  }
}