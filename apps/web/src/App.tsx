import { AppShell } from "./components/layout/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { NotesPage } from "./pages/NotesPage";
import { SearchPage } from "./pages/SearchPage";
import { WorkspaceAskPage } from "./pages/WorkspaceAskPage";

export default function App() {
  const path = window.location.pathname;

  let page = <DashboardPage />;

  if (path.includes("/notes")) page = <NotesPage />;
  if (path.includes("/documents")) page = <DocumentsPage />;
  if (path.includes("/search")) page = <SearchPage />;
  if (path.includes("/ask")) page = <WorkspaceAskPage />;

  return <AppShell>{page}</AppShell>;
}
