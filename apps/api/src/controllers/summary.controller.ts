import type { Request, Response } from "express";
import { SummaryService } from "../services/summary.service";

const summaryService = new SummaryService();

export class SummaryController {
  async generate(req: Request, res: Response) {
    const summary = await summaryService.generateSummary({
      workspaceId: req.params.workspaceId,
      requestedBy: req.user!.id,
      sourceType: req.body.sourceType,
      documentId: req.body.documentId,
      noteId: req.body.noteId
    });

    res.status(201).json({ data: summary });
  }

  async list(req: Request, res: Response) {
    const summaries = await summaryService.listSummaries(req.params.workspaceId);
    res.json({ data: summaries });
  }
}