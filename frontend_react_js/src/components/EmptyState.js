import React from "react";

// PUBLIC_INTERFACE
function EmptyState() {
  // Placeholder for empty notes state
  return (
    <div className="empty-state" tabIndex={0} role="status">
      <div className="empty-icon" aria-hidden="true">📝</div>
      <p>No notes available. Click "New" to create your first note!</p>
    </div>
  );
}

export default EmptyState;
