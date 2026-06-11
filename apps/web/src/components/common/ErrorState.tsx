export function ErrorState({ message }: { message: string }) {
  return (
    <div style={styles.box}>
      <strong>Error</strong>
      <p>{message}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  box: {
    padding: "18px",
    border: "1px solid #7f1d1d",
    borderRadius: "16px",
    background: "#450a0a",
    color: "#fecaca"
  }
};