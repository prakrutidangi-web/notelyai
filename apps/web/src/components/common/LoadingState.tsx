export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return <div style={styles.box}>{label}</div>;
}

const styles: Record<string, React.CSSProperties> = {
  box: {
    padding: "24px",
    border: "1px solid #334155",
    borderRadius: "16px",
    background: "#111827",
    color: "#cbd5e1"
  }
};