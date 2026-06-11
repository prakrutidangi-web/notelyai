import { NoteRepository } from "../repositories/note.repository";
import { ChunkRepository } from "../repositories/chunk.repository";
import { AiWorkerService } from "./aiWorker.service";
import { ApiError } from "../utils/ApiError";

export class NoteService {
  constructor(
    private readonly noteRepository = new NoteRepository(),
    private readonly chunkRepository = new ChunkRepository(),
    private readonly aiWorkerService = new AiWorkerService()
  ) {}

  async createNote(input: {
    workspaceId: string;
    ownerId: string;
    title: string;
    content: string;
    tags: string[];
  }) {
    const note = await this.noteRepository.create(input);

    await this.noteRepository.replaceTags(note.id, input.workspaceId, input.tags);

    const ingestion = await this.aiWorkerService.ingestText({
      text: `${input.title}\n\n${input.content}`,
      sourceType: "note",
      sourceId: note.id
    });

    await this.chunkRepository.replaceNoteChunks({
      noteId: note.id,
      workspaceId: input.workspaceId,
      chunks: ingestion.chunks
    });

    return note;
  }

  async updateNote(input: {
    noteId: string;
    workspaceId: string;
    title?: string;
    content?: string;
    status?: "active" | "archived" | "deleted";
    tags?: string[];
  }) {
    const existing = await this.noteRepository.findById(input.noteId, input.workspaceId);

    if (!existing) {
      throw ApiError.notFound("Note not found");
    }

    const updated = await this.noteRepository.update(input.noteId, input.workspaceId, {
      title: input.title,
      content: input.content,
      status: input.status
    });

    if (!updated) {
      throw ApiError.notFound("Note not found");
    }

    if (input.tags) {
      await this.noteRepository.replaceTags(input.noteId, input.workspaceId, input.tags);
    }

    if (input.title || input.content) {
      const ingestion = await this.aiWorkerService.ingestText({
        text: `${updated.title}\n\n${updated.content}`,
        sourceType: "note",
        sourceId: updated.id
      });

      await this.chunkRepository.replaceNoteChunks({
        noteId: updated.id,
        workspaceId: input.workspaceId,
        chunks: ingestion.chunks
      });
    }

    return updated;
  }

  async listNotes(input: {
    workspaceId: string;
    q?: string;
    status?: "active" | "archived" | "deleted";
    limit: number;
    offset: number;
  }) {
    return this.noteRepository.list(input);
  }

  async getNote(noteId: string, workspaceId: string) {
    const note = await this.noteRepository.findById(noteId, workspaceId);

    if (!note) {
      throw ApiError.notFound("Note not found");
    }

    return note;
  }
}