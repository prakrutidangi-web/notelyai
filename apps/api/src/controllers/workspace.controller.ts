import type { Request, Response } from "express";
import { WorkspaceService } from "../services/workspace.service";
import { SearchService } from "../services/search.service";

const workspaceService = new WorkspaceService();
const searchService = new SearchService();

export class WorkspaceController {
  async create(req: Request, res: Response) {
    const workspace = await workspaceService.createWorkspace({
      name: req.body.name,
      description: req.body.description,
      ownerId: req.user!.id
    });

    res.status(201).json({ data: workspace });
  }

  async list(req: Request, res: Response) {
    const workspaces = await workspaceService.listWorkspaces(req.user!.id);
    res.json({ data: workspaces });
  }

  async get(req: Request, res: Response) {
    const workspace = await workspaceService.getWorkspace(req.params.workspaceId);
    res.json({ data: workspace });
  }

  async ask(req: Request, res: Response) {
    const response = await searchService.askWorkspace({
      workspaceId: req.params.workspaceId,
      userId: req.user!.id,
      question: req.body.question,
      topK: req.body.topK
    });

    res.json(response);
  }
}