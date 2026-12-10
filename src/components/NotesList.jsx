import { AddNote } from "./AddNote";
import { Note } from "./Note";
import "./NotesList.css";

export const NotesList = ({
  notes,
  handleAddNote,
  handleEditNote,
  handleDeleteNote,
}) => {
  return (
    <>
      <div className="notes-list">
        {notes.map((note) => (
          <Note
            key={note.id}
            id={note.id}
            text={note.text}
            date={note.date}
            handleEditNote={handleEditNote}
            handleDeleteNote={handleDeleteNote}
          />
        ))}
        <AddNote handleAddNote={handleAddNote} />
      </div>
    </>
  );
};
