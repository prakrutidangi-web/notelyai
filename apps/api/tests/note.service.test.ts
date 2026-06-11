import { NoteService } from "../src/services/note.service";

describe("NoteService", () => {
  it("creates a note and indexes chunks", async () => {
    const noteRepository = {
      create: jest.fn().mockResolvedValue({
        id: "note-1",
        workspace_id: "workspace-1",
        owner_id: "user-1",
        title: "Planning",
        content: "Launch search first.",
        status: "active"
      }),
      replaceTags: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      list: jest.fn()
    };

    const chunkRepository = {
      replaceNoteChunks: jest.fn()
    };

    const aiWorkerService = {
      ingestText: jest.fn().mockResolvedValue({
        chunks: [
          {
            content: "Planning Launch search first.",
            tokenCount: 4,
            embedding: Array.from({ length: 1536 }, () => 0),
            embeddingModel: "text-embedding-3-small",
            metadata: {}
          }
        ]
      })
    };

    const service = new NoteService(
      noteRepository as never,
      chunkRepository as never,
      aiWorkerService as never
    );

    const result = await service.createNote({
      workspaceId: "workspace-1",
      ownerId: "user-1",
      title: "Planning",
      content: "Launch search first.",
      tags: ["planning"]
    });

    expect(result.id).toBe("note-1");
    expect(noteRepository.replaceTags).toHaveBeenCalled();
    expect(chunkRepository.replaceNoteChunks).toHaveBeenCalled();
  });
});