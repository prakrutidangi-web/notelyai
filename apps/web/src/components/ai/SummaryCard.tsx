import type { Summary } from "../../types/api";
import { formatDate } from "../../utils/formatDate";

export function SummaryCard({ summary }: { summary: Summary }) {
  return (
    <article style={styles.card}>
      <div style={styles.row}>
        <h3>{summary.source_type} summary</h3>
        <span style={styles.model}>{summary.model}</span>
      </div>

      <p style={styles.text}>{summary.summary_text}</p>
      <p style={styles.meta}>
        {summary.source_chunk_ids.length} source chunks · {formatDate(summary.created_at)}
      </p>
    </article>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: "20px",
    borderRadius: "18px",
    background: "#111827",
    border: "1px solid #334155"
  },
  row: {
    display: "flex",
    justifyContent: "space-between"
  },
  model: {
    color: "#93c5fd",
    fontSize: "13px"
  },
  text: {
    color: "#cbd5e1",
    lineHeight: 1.7
  },
  meta: {
    color: "#64748b",
    fontSize: "13px"
  }
};