import type { DocumentRecord } from "../../types/api";
import { formatDate } from "../../utils/formatDate";

export function DocumentCard({ document }: { document: DocumentRecord }) {
  const statusColor =
    document.status === "indexed"
      ? "#064e3b"
      : document.status === "failed"
        ? "#7f1d1d"
        : "#334155";

  return (
    <article style={styles.card}>
      <div style={styles.row}>
        <h3>{document.title}</h3>
        <span style={{ ...styles.status, background: statusColor }}>
          {document.status}
        </span>
      </div>

      <p style={styles.meta}>{document.mime_type ?? "text/plain"}</p>
      <p style={styles.meta}>Created {formatDate(document.created_at)}</p>

      {document.failure_reason && (
        <p style={styles.error}>Failure: {document.failure_reason}</p>
      )}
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
    justifyContent: "space-between",
    gap: "16px"
  },
  status: {
    padding: "4px 10px",
    borderRadius: "999px",
    color: "#fff",
    fontSize: "12px"
  },
  meta: {
    color: "#94a3b8"
  },
  error: {
    color: "#fecaca"
  }
};