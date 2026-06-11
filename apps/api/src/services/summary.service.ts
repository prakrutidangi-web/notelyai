import { ChunkRepository } from "../repositories/chunk.repository";
import { DocumentRepository } from "../repositories/document.repository";
import { NoteRepository } from "../repositories/note.repository";
import { SummaryRepository } from "../repositories/summary.repository";
import { AiWorkerService } from "./aiWorker.service";
import { ApiError } from "../utils/ApiError";

export class SummaryService {
  constructor(
    private readonly chunkRepository = new ChunkRepository(),
    private readonly documentRepository = new DocumentRepository(),
    private readonly noteRepository = new NoteRepository(),
    private readonly summaryRepository = new SummaryRepository(),
    private readonly aiWorkerService = new AiWorkerService()
  ) {}

  async generateSummary(input: {
    workspaceId: string;
    requestedBy: string;
    sourceType: "document" | "note";
    documentId?: string;
    noteId?: string;
  }) {
    if (input.sourceType === "document") {
      if (!input.documentId) {
        throw ApiError.badRequest("documentId is required");
      }

      const document = await this.documentRepository.findById(
        input.documentId,
        input.workspaceId
      );

      if (!document) {
        throw ApiError.notFound("Document not found");
      }

      const chunks = await this.chunkRepository.getDocumentChunks(
        input.documentId,
        input.workspaceId
      );

      const generated = await this.aiWorkerService.generateSummary({
        title: document.title,
        chunks
      });

      return this.summaryRepository.create({
        workspaceId: input.workspaceId,
        requestedBy: input.requestedBy,
        sourceType: "document",
        documentId: input.documentId,
        summaryText: generated.summary,
        sourceChunkIds: chunks.map((chunk) => chunk.id),
        model: generated.model
      });
    }

    if (!input.noteId) {
      throw ApiError.badRequest("noteId is required");
    }

    const note = await this.noteRepository.findById(input.noteId, input.workspaceId);

    if (!note) {
      throw ApiError.notFound("Note not found");
    }

    const chunks = await this.chunkRepository.getNoteChunks(input.noteId, input.workspaceId);

    const generated = await this.aiWorkerService.generateSummary({
      title: note.title,
      chunks
    });

    return this.summaryRepository.create({
      workspaceId: input.workspaceId,
      requestedBy: input.requestedBy,
      sourceType: "note",
      noteId: input.noteId,
      summaryText: generated.summary,
      sourceChunkIds: chunks.map((chunk) => chunk.id),
      model: generated.model
    });
  }

  async listSummaries(workspaceId: string) {
    return this.summaryRepository.listForWorkspace(workspaceId);
  }
}