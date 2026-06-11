import { useState } from "react";
import { createNote } from "../../api/notesApi";
import { DEMO_WORKSPACE_ID } from "../../api/workspaceApi";

export function NoteEditor({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState("Launch Planning");
  const [content, setContent] = useState(
    "We should prioritize semantic search, source citations, and AI summaries for the first release."
  );
  const [tags, setTags] = useState("planning, ai");
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    setSaving(true);

    try {
      await createNote({
        workspaceId: DEMO_WORKSPACE_ID,
        title,
        content,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      });

      onCreated();
    } finally {
      setSaving(false);
    }
  }

  return (
    <section style={styles.card}>
      <h2>Create note</h2>

      <label style={styles.label}>Title</label>
      <input style={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} />

      <label style={styles.label}>Content</label>
      <textarea
        style={styles.textarea}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <label style={styles.label}>Tags</label>
      <input style={styles.input} value={tags} onChange={(e) => setTags(e.target.value)} />

      <button style={styles.button} onClick={handleSubmit} disabled={saving}>
        {saving ? "Saving..." : "Create and index note"}
      </button>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: "24px",
    borderRadius: "18px",
    background: "#111827",
    border: "1px solid #334155"
  },
  label: {
    display: "block",
    marginTop: "16px",
    marginBottom: "8px",
    color: "#94a3b8"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e2e8f0"
  },
  textarea: {
    width: "100%",
    minHeight: "140px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e2e8f0"
  },
  button: {
    marginTop: "18px",
    padding: "12px 16px",
    borderRadius: "12px",
    border: 0,
    background: "#2563eb",
    color: "white",
    fontWeight: 700,
    cursor: "pointer"
  }
};