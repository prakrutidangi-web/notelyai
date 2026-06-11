import { useState } from "react";
import { semanticSearch } from "../api/searchApi";
import { DEMO_WORKSPACE_ID } from "../api/workspaceApi";
import type { SearchResult } from "../types/api";

export function SearchPage() {
  const [query, setQuery] = useState("semantic search and workspace summaries");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    setLoading(true);

    try {
      const response = await semanticSearch({
        workspaceId: DEMO_WORKSPACE_ID,
        query,
        topK: 8,
        sourceTypes: ["document", "note"]
      });

      setResults(response.results);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={styles.card}>
      <h2>Semantic Search</h2>

      <div style={styles.searchRow}>
        <input
          style={styles.input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button style={styles.button} onClick={handleSearch}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div style={styles.results}>
        {results.map((result) => (
          <article key={result.chunk_id} style={styles.result}>
            <div style={styles.row}>
              <h3>{result.title}</h3>
              <span style={styles.score}>{Number(result.score).toFixed(3)}</span>
            </div>
            <p>{result.content}</p>
            <p style={styles.meta}>{result.source_type}</p>
          </article>
        ))}
      </div>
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
  searchRow: {
    display: "flex",
    gap: "12px"
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#020617",
    color: "#e2e8f0"
  },
  button: {
    padding: "12px 18px",
    borderRadius: "12px",
    border: 0,
    background: "#2563eb",
    color: "white",
    fontWeight: 700
  },
  results: {
    marginTop: "24px",
    display: "grid",
    gap: "16px"
  },
  result: {
    padding: "18px",
    borderRadius: "16px",
    background: "#020617",
    border: "1px solid #1e293b"
  },
  row: {
    display: "flex",
    justifyContent: "space-between"
  },
  score: {
    color: "#86efac"
  },
  meta: {
    color: "#94a3b8"
  }
};