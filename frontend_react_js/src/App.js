import React, { useState, useCallback } from "react";
import "./App.css";
import "./index.css";
import Header from "./components/Header";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";
import useNotes from "./hooks/useNotes";
import ConfirmDialog from "./components/ConfirmDialog";
import EmptyState from "./components/EmptyState";

// PUBLIC_INTERFACE
function App() {
  // THEME MANAGEMENT
  const [theme, setTheme] = useState("light");
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const toggleTheme = useCallback(
    () => setTheme(t => (t === "light" ? "dark" : "light")),
    []
  );

  // NOTES HOOK
  const {
    notes,
    selectedId,
    setSelectedId,
    createNote,
    updateNote,
    deleteNote,
    searchQuery,
    setSearchQuery,
    filteredNotes,
  } = useNotes();

  // DELETE CONFIRM STATE
  const [confirmId, setConfirmId] = useState(null);

  const onSelect = id => setSelectedId(id);
  const onCreate = () => createNote();
  const onDelete = id => setConfirmId(id);

  // Remove note after confirmation
  const handleConfirmDelete = () => {
    if (confirmId) {
      deleteNote(confirmId);
      setConfirmId(null);
    }
  };
  const handleCancelDelete = () => setConfirmId(null);

  // Find the selected note
  const selectedNote =
    filteredNotes.find(n => n.id === selectedId) ||
    notes.find(n => n.id === selectedId) ||
    null;

  return (
    <div className={`App theme-${theme}`}>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="notes-main">
        <div className="notes-layout">
          <NotesList
            notes={filteredNotes}
            selectedId={selectedId}
            onSelect={onSelect}
            onCreate={onCreate}
            onDelete={onDelete}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <div className="notes-panel">
            {filteredNotes.length === 0 ? (
              <EmptyState />
            ) : (
              <NoteEditor
                note={selectedNote}
                onUpdate={payload => {
                  if (selectedNote)
                    updateNote(selectedNote.id, payload);
                }}
                onDelete={() => onDelete(selectedId)}
              />
            )}
          </div>
        </div>
      </main>
      <ConfirmDialog
        open={!!confirmId}
        title="Delete note?"
        message="This action cannot be undone. Are you sure?"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default App;
