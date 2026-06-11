export function EmptyState({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div style={styles.box}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  box: {
    padding: "28px",
    border: "1px dashed #475569",
    borderRadius: "18px",
    background: "#0f172a",
    color: "#cbd5e1"
  }
};