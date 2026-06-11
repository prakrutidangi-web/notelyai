import type { Request, Response } from "express";
import { DocumentService } from "../services/document.service";

const documentService = new DocumentService();

export class DocumentController {
  async createTextDocument(req: Request, res: Response) {
    const document = await documentService.createTextDocument({
      workspaceId: req.params.workspaceId,
      uploadedBy: req.user!.id,
      title: req.body.title,
      rawText: req.body.rawText
    });

    res.status(201).json({ data: document });
  }

  async list(req: Request, res: Response) {
    const documents = await documentService.listDocuments(req.params.workspaceId);
    res.json({ data: documents });
  }

  async get(req: Request, res: Response) {
    const document = await documentService.getDocument(
      req.params.documentId,
      req.params.workspaceId
    );

    res.json({ data: document });
  }
}