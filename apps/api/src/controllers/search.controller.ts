import type { Request, Response } from "express";
import { SearchService } from "../services/search.service";

const searchService = new SearchService();

export class SearchController {
  async semanticSearch(req: Request, res: Response) {
    const result = await searchService.semanticSearch({
      workspaceId: req.params.workspaceId,
      userId: req.user!.id,
      query: req.body.query,
      topK: req.body.topK,
      sourceTypes: req.body.sourceTypes
    });

    res.json(result);
  }
}