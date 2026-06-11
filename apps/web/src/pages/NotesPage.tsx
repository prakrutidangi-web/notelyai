import { useEffect, useState } from "react";
import { listNotes } from "../api/notesApi";
import { DEMO_WORKSPACE_ID } from "../api/workspaceApi";
import { NoteEditor } from "../components/notes/NoteEditor";
import { NotesList } from "../components/notes/NotesList";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorState } from "../components/common/ErrorState";
import type { Note } from "../types/api";

export function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadNotes() {
    setLoading(true);
    setError(null);

    try {
      const response = await listNotes(DEMO_WORKSPACE_ID);
      setNotes(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load notes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNotes();
  }, []);

  return (
    <div style={styles.grid}>
      <NoteEditor onCreated={loadNotes} />

      <section>
        <h2>Notes</h2>
        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}
        {!loading && !error && <NotesList notes={notes} />}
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
  }
};