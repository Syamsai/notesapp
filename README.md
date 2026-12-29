# Notes App

A simple notes app built with **React** and **Material UI**. You can add, edit, delete and search notes.

## Features

- **Add notes** with a live counter that limits each note to 200 characters.
- **Edit notes**: the pencil icon opens an edit card for that note, and saving updates the note's date.
- **Delete notes** with the trash icon.
- **Search** that filters notes as you type.
- Each note is stamped with the date it was created or last updated.

Notes are kept in React state, so the app starts with sample notes and resets when the page reloads.

## Tech stack

- React 17 (hooks: `useState`)
- Material UI 5 (icons) and Emotion
- nanoid for note IDs
- Create React App (`react-scripts`)

## Getting started

```bash
npm install
npm start            # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm start` | Start the development server |
| `npm test` | Run tests in watch mode |
| `npm run build` | Build for production into `build/` |

## Project structure

```
src/
├── App.js                 # notes state and the add, edit, delete and search handlers
└── components/
    ├── NotesList.jsx      # grid of notes plus the "add note" card
    ├── Note.jsx           # a single note with edit and delete icons
    ├── AddNote.jsx        # new-note card with the character counter
    ├── EditNote.jsx       # edit card for the selected note
    └── Search.jsx         # search box
```
