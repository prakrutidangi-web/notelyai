import type { Note } from "../../types/api";
import { formatDate } from "../../utils/formatDate";

export function NotesList({ notes }: { notes: Note[] }) {
  return (
    <div style={styles.grid}>
      {notes.map((note) => (
        <article key={note.id} style={styles.card}>
          <div style={styles.row}>
            <h3>{note.title}</h3>
            <span style={styles.status}>{note.status}</span>
          </div>

          <p style={styles.content}>{note.content}</p>
          <p style={styles.meta}>Updated {formatDate(note.updated_at)}</p>
        </article>
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: "grid",
    gap: "16px"
  },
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
    background: "#064e3b",
    color: "#bbf7d0",
    fontSize: "12px"
  },
  content: {
    color: "#cbd5e1",
    lineHeight: 1.6
  },
  meta: {
    color: "#64748b",
    fontSize: "13px"
  }
};