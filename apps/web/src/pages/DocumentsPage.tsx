import { useEffect, useState } from "react";
import { listDocuments } from "../api/documentsApi";
import { DEMO_WORKSPACE_ID } from "../api/workspaceApi";
import { DocumentUploadPanel } from "../components/documents/DocumentUploadPanel";
import { DocumentCard } from "../components/documents/DocumentCard";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorState } from "../components/common/ErrorState";
import type { DocumentRecord } from "../types/api";

export function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadDocuments() {
    setLoading(true);
    setError(null);

    try {
      const response = await listDocuments(DEMO_WORKSPACE_ID);
      setDocuments(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load documents");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDocuments();
  }, []);

  return (
    <div style={styles.grid}>
      <DocumentUploadPanel onCreated={loadDocuments} />

      <section>
        <h2>Documents</h2>
        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}
        <div style={styles.list}>
          {documents.map((document) => (
            <DocumentCard key={document.id} document={document} />
          ))}
        </div>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    gap: "24px",
    alignItems: "start"
  },
  list: {
    display: "grid",
    gap: "16px"
  }
};