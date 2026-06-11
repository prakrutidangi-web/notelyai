export function DashboardPage() {
  return (
    <div style={styles.grid}>
      <section style={styles.hero}>
        <h2>Workspace intelligence for notes, documents, and decisions</h2>
        <p>
          Create notes, ingest documents, run semantic search, generate AI summaries,
          and ask questions across saved workspace knowledge.
        </p>
      </section>

      {[
        ["REST endpoints", "15+"],
        ["Database tables", "11"],
        ["AI workflows", "4"],
        ["Role levels", "4"]
      ].map(([label, value]) => (
        <section key={label} style={styles.stat}>
          <strong>{value}</strong>
          <p>{label}</p>
        </section>
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "18px"
  },
  hero: {
    gridColumn: "1 / -1",
    padding: "32px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, #1d4ed8, #7c3aed)",
    color: "white"
  },
  stat: {
    padding: "24px",
    borderRadius: "18px",
    background: "#111827",
    border: "1px solid #334155"
  }
};