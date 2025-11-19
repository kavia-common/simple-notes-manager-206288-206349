import React from "react";

// PUBLIC_INTERFACE
function Header({ theme, onToggleTheme }) {
  /** App header with title and optional theme toggle */
  return (
    <header className="notes-header" role="banner">
      <div className="notes-header-inner">
        <h1 className="notes-title" tabIndex={0}>
          Ocean Notes
        </h1>
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}

export default Header;
