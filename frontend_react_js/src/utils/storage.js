//
// src/utils/storage.js
//
// Utility functions for persisting notes using localStorage (under key 'notes.v1').
//

const NOTES_KEY = 'notes.v1';

// PUBLIC_INTERFACE
export function loadNotes() {
  /** Loads the notes array from localStorage, safely parses JSON, returns [] on error. */
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data;
  } catch (e) {
    return [];
  }
}

// PUBLIC_INTERFACE
export function saveNotes(notes) {
  /** Saves the notes array to localStorage, using safe JSON.stringify. */
  try {
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(Array.isArray(notes) ? notes : []));
    return true;
  } catch (e) {
    // Ignore write error (full, etc.)
    return false;
  }
}
