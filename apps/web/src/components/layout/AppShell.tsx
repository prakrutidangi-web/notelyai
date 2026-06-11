import type { ReactNode } from "react";
import { WorkspaceSidebar } from "./WorkspaceSidebar";
import { useSessionUser } from "../../hooks/useSessionUser";

export function AppShell({ children }: { children: ReactNode }) {
  const user = useSessionUser();

  return (
    <div style={styles.shell}>
      <WorkspaceSidebar />

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>AI Collaborative Knowledge Workspace</p>
            <h1 style={styles.title}>NotelyAI</h1>
          </div>

          <div style={styles.userPill}>
            <span style={styles.avatar}>{user.name.charAt(0)}</span>
            <div>
              <strong>{user.name}</strong>
              <p style={styles.role}>{user.role}</p>
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  shell: {
    minHeight: "100vh",
    display: "flex",
    background: "#0f172a",
    color: "#e2e8f0",
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
  },
  main: {
    flex: 1,
    padding: "32px",
    overflow: "auto"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px"
  },
  eyebrow: {
    color: "#38bdf8",
    margin: 0,
    fontSize: "13px",
    textTransform: "uppercase",
    letterSpacing: "0.08em"
  },
  title: {
    margin: "6px 0 0",
    fontSize: "36px"
  },
  userPill: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 14px",
    border: "1px solid #334155",
    borderRadius: "999px",
    background: "#111827"
  },
  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "#2563eb",
    fontWeight: 800
  },
  role: {
    margin: 0,
    color: "#94a3b8",
    fontSize: "12px"
  }
};