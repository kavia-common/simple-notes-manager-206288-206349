import React from "react";

// PUBLIC_INTERFACE
function NoteItem({
  note,
  selected,
  onClick,
  onDelete,
  ...props
}) {
  // Format updated time for display
  const updatedStr = new Date(note.updatedAt).toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`note-item${selected ? " selected" : ""}`}
      tabIndex={0}
      aria-current={selected ? "true" : "false"}
      onClick={onClick}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") onClick();
        if (e.key === "Delete" || e.key === "Backspace") onDelete();
      }}
      role="button"
      aria-label={`Select note: ${note.title}`}
      {...props}
    >
      <div className="note-item-main">
        <div className="note-title">{note.title || "Untitled"}</div>
        <div className="note-updated" aria-label="Last updated">{updatedStr}</div>
      </div>
      <button
        className="note-delete-btn"
        onClick={e => { e.stopPropagation(); onDelete(); }}
        aria-label="Delete note"
        title="Delete"
        tabIndex={0}
      >🗑️</button>
    </div>
  );
}

export default NoteItem;
