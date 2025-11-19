import React from "react";
import NoteItem from "./NoteItem";

// PUBLIC_INTERFACE
function NotesList({
  notes,
  selectedId,
  onSelect,
  onCreate,
  onDelete,
  searchQuery,
  setSearchQuery
}) {
  return (
    <aside className="notes-list" aria-label="Sidebar: Notes list">
      <div className="notes-list-header">
        <input
          className="notes-search"
          type="search"
          placeholder="Search notes…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          aria-label="Search notes"
        />
        <button className="btn btn-new-note" onClick={onCreate} aria-label="New note">
          + New
        </button>
      </div>
      <nav className="notes-list-nav" aria-label="Notes">
        {notes.length === 0 ? (
          <div className="notes-empty" role="status" tabIndex={0}>No notes found.</div>
        ) : (
          notes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              selected={selectedId === note.id}
              onClick={() => onSelect(note.id)}
              onDelete={() => onDelete(note.id)}
            />
          ))
        )}
      </nav>
    </aside>
  );
}

export default NotesList;
