const links = [
  { label: "Dashboard", href: "/" },
  { label: "Notes", href: "/notes" },
  { label: "Documents", href: "/documents" },
  { label: "Search", href: "/search" },
  { label: "Ask AI", href: "/ask" }
];

export function WorkspaceSidebar() {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>N</div>

      <div>
        <p style={styles.sectionLabel}>Workspace</p>
        <h2 style={styles.workspace}>Product Research</h2>
      </div>

      <nav style={styles.nav}>
        {links.map((link) => (
          <a key={link.href} href={link.href} style={styles.link}>
            {link.label}
          </a>
        ))}
      </nav>

      <div style={styles.footer}>
        <p style={styles.sectionLabel}>Roles</p>
        <p style={styles.small}>owner · admin · editor · viewer</p>
      </div>
    </aside>
  );
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: "260px",
    padding: "28px",
    borderRight: "1px solid #1e293b",
    background: "#020617",
    display: "flex",
    flexDirection: "column",
    gap: "28px"
  },
  logo: {
    width: "44px",
    height: "44px",
    borderRadius: "14px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    fontWeight: 900,
    fontSize: "24px"
  },
  sectionLabel: {
    margin: 0,
    color: "#64748b",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.08em"
  },
  workspace: {
    margin: "8px 0 0",
    fontSize: "20px"
  },
  nav: {
    display: "grid",
    gap: "10px"
  },
  link: {
    color: "#cbd5e1",
    textDecoration: "none",
    padding: "12px 14px",
    borderRadius: "12px",
    background: "#0f172a",
    border: "1px solid #1e293b"
  },
  footer: {
    marginTop: "auto",
    padding: "16px",
    borderRadius: "16px",
    background: "#0f172a",
    border: "1px solid #1e293b"
  },
  small: {
    color: "#94a3b8",
    fontSize: "13px"
  }
};