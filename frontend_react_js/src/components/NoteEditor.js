import React, { useState, useEffect, useRef } from "react";

// PUBLIC_INTERFACE
function NoteEditor({ note, onUpdate, onDelete }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const firstUpdate = useRef(true);

  // Sync local state with note prop changes
  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
  }, [note && note.id]);

  // Autosave on change (except immediately on mount)
  useEffect(() => {
    if (!note) return;
    if (firstUpdate.current) {
      firstUpdate.current = false;
      return;
    }
    const timer = setTimeout(() => {
      if (title !== note.title || content !== note.content) {
        onUpdate({ title, content });
      }
    }, 200); // Debounced
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [title, content]);

  if (!note) {
    return (
      <section className="note-editor empty" tabIndex={0}>
        <p>Select or create a note to get started.</p>
      </section>
    );
  }

  return (
    <section className="note-editor" aria-label="Note editor" tabIndex={0}>
      <input
        className="note-title-input"
        type="text"
        aria-label="Note title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        maxLength={80}
      />
      <textarea
        className="note-content-textarea"
        aria-label="Note content"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write your notes here…"
        rows={16}
        spellCheck={true}
      />
      <div className="editor-actions">
        <button className="btn btn-delete" onClick={onDelete} aria-label="Delete note">
          Delete
        </button>
      </div>
    </section>
  );
}

export default NoteEditor;
