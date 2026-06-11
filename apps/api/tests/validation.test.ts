import { createNoteSchema } from "../src/validators/note.validators";
import { askWorkspaceSchema } from "../src/validators/workspace.validators";

describe("request validation", () => {
  it("validates note creation payloads", () => {
    const result = createNoteSchema.safeParse({
      title: "Planning",
      content: "Launch semantic search first.",
      tags: ["planning"]
    });

    expect(result.success).toBe(true);
  });

  it("rejects short workspace questions", () => {
    const result = askWorkspaceSchema.safeParse({
      question: "Hi",
      topK: 5
    });

    expect(result.success).toBe(false);
  });
});