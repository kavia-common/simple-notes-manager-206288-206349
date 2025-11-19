//
// src/hooks/useNotes.js
// Custom React hook for notes CRUD logic, search, selection, and localStorage sync.
//

import { useEffect, useState, useCallback, useMemo } from 'react';
import { loadNotes, saveNotes } from '../utils/storage';

// Simple ID generator (timestamp plus random)
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/**
 * Note: {
 *   id: string,
 *   title: string,
 *   content: string,
 *   updatedAt: number
 * }
 */

// PUBLIC_INTERFACE
function useNotes() {
  /** Hook for managing the notes list, selection, search, CRUD, and localStorage persistence. */
  const [notes, setNotes] = useState(() => loadNotes());
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Persist notes to localStorage on changes
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Filter notes via search
  const filteredNotes = useMemo(() => {
    if (!searchQuery) return notes;
    const q = searchQuery.toLowerCase();
    return notes.filter(
      n =>
        n.title.toLowerCase().includes(q) ||
        (n.content && n.content.toLowerCase().includes(q))
    );
  }, [notes, searchQuery]);

  // Select first note if available (on initial load or after deleting/creating)
  useEffect(() => {
    if (notes.length && (selectedId == null || !notes.find(n => n.id === selectedId))) {
      setSelectedId(notes[0].id);
    } else if (notes.length === 0) {
      setSelectedId(null);
    }
    // eslint-disable-next-line
  }, [notes]);

  // PUBLIC_INTERFACE
  const createNote = useCallback(() => {
    const now = Date.now();
    const newNote = {
      id: genId(),
      title: 'Untitled',
      content: '',
      updatedAt: now
    };
    setNotes(ns => [newNote, ...ns]);
    setSelectedId(newNote.id);
    return newNote;
  }, []);

  // PUBLIC_INTERFACE
  const updateNote = useCallback((id, changes) => {
    setNotes(ns =>
      ns.map(note =>
        note.id === id ? { ...note, ...changes, updatedAt: Date.now() } : note
      )
    );
  }, []);

  // PUBLIC_INTERFACE
  const deleteNote = useCallback(id => {
    setNotes(ns => ns.filter(note => note.id !== id));
    if (selectedId === id) setSelectedId(null);
  }, [selectedId]);

  return {
    notes,
    selectedId,
    setSelectedId,
    createNote,
    updateNote,
    deleteNote,
    searchQuery,
    setSearchQuery,
    filteredNotes,
  };
}

export default useNotes;
