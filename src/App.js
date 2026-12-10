import "./App.css";
import { nanoid } from "nanoid";
import { useState } from "react";
import { NotesList } from "./components/NotesList";
import { EditNote } from "./components/EditNote";
import { Search } from "./components/Search";

const ListOfNotes = [
  { id: nanoid(), text: "This is my first note!", date: "01/03/2022" },
  { id: nanoid(), text: "This is my second note!", date: "02/03/2022" },
  { id: nanoid(), text: "This is my third note!", date: "03/03/2022" },
  { id: nanoid(), text: "This is my fourth note!", date: "04/03/2022" },
];

function App() {
  const [notes, setNotes] = useState(ListOfNotes);
  const [searchText, setSearchText] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState();
  const [editText, setEditText] = useState("");

  const addNote = (text) => {
    const date = new Date();
    const newNote = {
      id: nanoid(),
      text: text,
      date: date.toLocaleDateString(),
    };

    const newNotes = [...notes, newNote];

    setNotes(newNotes);
  };

  const editNote = (id, text) => {
    console.log(id, text);
    setEditId(id);
    setEditText(text);
    handleEditMode();
  };

  const handleEditMode = () => {
    setEditMode((prevMode) => !prevMode);
  };

  const updateNote = (text) => {
    const date = new Date();
    const newRemovedNotes = notes.filter((note) => note.id !== editId);

    const newNote = {
      id: editId,
      text: text,
      date: date.toLocaleDateString(),
    };

    const newNotes = [...newRemovedNotes, newNote];

    setNotes(newNotes);
  };

  const deleteNote = (id) => {
    const newNotes = notes.filter((note) => note.id !== id);
    setNotes(newNotes);
  };

  return (
    <div className="container">
      {!editMode ? (
        <>
          <Search handleSearchNote={setSearchText} />
          <NotesList
            notes={notes.filter((note) =>
              note.text.toLowerCase().includes(searchText)
            )}
            handleAddNote={addNote}
            handleEditNote={editNote}
            handleDeleteNote={deleteNote}
          />
        </>
      ) : (
        <>
          <Search handleSearchNote={setSearchText} />
          <EditNote
            editText={editText}
            editOpen={editMode}
            handleEditMode={handleEditMode}
            handeUpdateNote={updateNote}
          />
          <NotesList
            notes={notes.filter((note) =>
              note.text.toLowerCase().includes(searchText)
            )}
            handleAddNote={addNote}
            handleEditNote={editNote}
            handleDeleteNote={deleteNote}
          />
        </>
      )}
    </div>
  );
}

export default App;
