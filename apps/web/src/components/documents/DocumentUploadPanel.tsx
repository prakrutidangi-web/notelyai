import { useState } from "react";
import { createTextDocument } from "../../api/documentsApi";
import { DEMO_WORKSPACE_ID } from "../../api/workspaceApi";

export function DocumentUploadPanel({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState("AI Workspace Strategy Memo");
  const [rawText, setRawText] = useState(
    "The AI workspace should support ingestion, semantic retrieval, note organization, summaries, and grounded workspace question answering."
  );
  const [saving, setSaving] = useState(false);

  async function handleCreate() {
    setSaving(true);

    try {
      await createTextDocument({
        workspaceId: DEMO_WORKSPACE_ID,
        title,
        rawText
      });

      onCreated();
    } finally {
      setSaving(false);
    }
  }

  return (
    <section style={styles.card}>
      <h2>Add raw text document</h2>

      <label style={styles.label}>Title</label>
      <input style={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} />

      <label style={styles.label}>Document text</label>
      <textarea
        style={styles.textarea}
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
      />

      <button style={styles.button} onClick={handleCreate} disabled={saving}>
        {saving ? "Indexing..." : "Create and index document"}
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
    minHeight: "150px",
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
    background: "#7c3aed",
    color: "white",
    fontWeight: 700,
    cursor: "pointer"
  }
};