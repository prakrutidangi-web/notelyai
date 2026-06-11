import { useState } from "react";
import { askWorkspace, DEMO_WORKSPACE_ID } from "../../api/workspaceApi";
import type { AskResponse } from "../../types/api";

export function AskWorkspacePanel() {
  const [question, setQuestion] = useState(
    "What are the key decisions from our product planning notes?"
  );
  const [response, setResponse] = useState<AskResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    setLoading(true);

    try {
      const result = await askWorkspace({
        workspaceId: DEMO_WORKSPACE_ID,
        question,
        topK: 5
      });

      setResponse(result);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={styles.card}>
      <h2>Ask Workspace AI</h2>

      <textarea
        style={styles.textarea}
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
      />

      <button style={styles.button} onClick={handleAsk} disabled={loading}>
        {loading ? "Thinking..." : "Ask workspace"}
      </button>

      {response && (
        <div style={styles.answer}>
          <h3>Answer</h3>
          <p>{response.answer}</p>

          <p style={styles.meta}>
            Model: {response.model} · Retrieved chunks: {response.retrievedChunks} ·
            Confidence: {response.confidenceScore}
          </p>

          <h4>Sources</h4>
          {response.sources.map((source) => (
            <div key={source.chunkId} style={styles.source}>
              <strong>{source.title}</strong>
              <p>
                {source.sourceType} · score {Number(source.score).toFixed(3)}
              </p>
            </div>
          ))}
        </div>
      )}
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
  textarea: {
    width: "100%",
    minHeight: "120px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e2e8f0"
  },
  button: {
    marginTop: "16px",
    padding: "12px 16px",
    borderRadius: "12px",
    border: 0,
    background: "#2563eb",
    color: "white",
    fontWeight: 700,
    cursor: "pointer"
  },
  answer: {
    marginTop: "24px",
    padding: "20px",
    borderRadius: "16px",
    background: "#020617",
    border: "1px solid #1e293b"
  },
  meta: {
    color: "#94a3b8"
  },
  source: {
    padding: "12px",
    borderRadius: "12px",
    background: "#0f172a",
    marginTop: "10px"
  }
};