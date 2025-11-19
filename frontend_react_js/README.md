# Ocean Notes – Simple React Notes App

A modern, responsive Notes application using React. Create, edit, search, and manage your notes with a beautiful Ocean Professional theme. All notes are **persisted in your browser** using localStorage.

---

## Features

- **Two-pane layout**: Sidebar shows all notes; main panel for edit/view
- **Create/Edit/Delete**: Make new notes, update their content, or delete as needed
- **Persistent**: Notes are **saved in your browser** (localStorage) — survive reloads and restarts
- **Search**: Instant search filtering by title and content
- **Keyboard accessible**: Full tab/arrow navigation, focus outlines, ARIA for accessibility
- **Responsive**: Layout adapts—sidebar collapses on small/mobile
- **Autosave**: Changes to notes are saved instantly as you type
- **Ocean Professional Theme**: Clean look, blue gradients, gold accents, rounded corners, soft shadows
- **Theme Toggle**: Switch between light/dark using the ☀️/🌙 button

---

## How Notes are Stored

- **LocalStorage:** All notes are stored under the key `"notes.v1"` in your browser's local storage.
- **Data Model:**
  ```json
  {
    "id": "string (uuid or timestamp)",
    "title": "string",
    "content": "string",
    "updatedAt": "number (timestamp in ms)"
  }
  ```
- **Important:** If you clear browser storage/cookies/data, **your notes will be lost**. No data is synced to the cloud or sent to a backend.

## Running the App

1. Install dependencies if needed:
   ```
   npm install
   ```
2. Start in development mode:
   ```
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000)

3. Build for production:
   ```
   npm run build
   ```

---

## Keyboard Tips

- **Tab/Shift+Tab** cycles through all interactive controls (sidebar, editor, buttons).
- **Enter/Space** on a note selects it.
- **Delete/Backspace** on a selected note or delete button removes that note.
- **Theme Toggle:** Use the ☀️/🌙 button or keyboard tab to quickly switch themes.

## Limitations

- **Persistence is local:** Your notes are saved *only* in your browser.
- **Clearing your browser storage** or using a different browser/device will wipe notes.
- **No Markdown preview**: Content is plain text (but markdown-ready).
- **Not connected to any backend** or external service.

---

## Customization

- Colors are defined as CSS variables in `src/App.css` for easy theming.
- You can extend the UI by adding new components in the `src/components/` folder, or adjust note saving logic in `src/hooks/useNotes.js`.

---

Made with ❤️ and the Ocean Professional palette!
