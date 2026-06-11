import { DocumentRepository } from "../repositories/document.repository";
import { ChunkRepository } from "../repositories/chunk.repository";
import { AiWorkerService } from "./aiWorker.service";
import { ApiError } from "../utils/ApiError";
import { logger } from "../utils/logger";

export class DocumentService {
  constructor(
    private readonly documentRepository = new DocumentRepository(),
    private readonly chunkRepository = new ChunkRepository(),
    private readonly aiWorkerService = new AiWorkerService()
  ) {}

  async createTextDocument(input: {
    workspaceId: string;
    uploadedBy: string;
    title: string;
    rawText: string;
  }) {
    const document = await this.documentRepository.createTextDocument(input);

    try {
      await this.documentRepository.updateStatus({
        documentId: document.id,
        status: "processing"
      });

      const ingestion = await this.aiWorkerService.ingestText({
        text: input.rawText,
        sourceType: "document",
        sourceId: document.id
      });

      await this.chunkRepository.replaceDocumentChunks({
        documentId: document.id,
        workspaceId: input.workspaceId,
        chunks: ingestion.chunks
      });

      await this.documentRepository.updateStatus({
        documentId: document.id,
        status: "indexed"
      });
    } catch (error) {
      logger.error({ error, documentId: document.id }, "Document ingestion failed");

      await this.documentRepository.updateStatus({
        documentId: document.id,
        status: "failed",
        failureReason: error instanceof Error ? error.message : "Unknown ingestion error"
      });
    }

    return this.documentRepository.findById(document.id, input.workspaceId);
  }

  async listDocuments(workspaceId: string) {
    return this.documentRepository.list(workspaceId);
  }

  async getDocument(documentId: string, workspaceId: string) {
    const document = await this.documentRepository.findById(documentId, workspaceId);

    if (!document) {
      throw ApiError.notFound("Document not found");
    }

    return document;
  }
}