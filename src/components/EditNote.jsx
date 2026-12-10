import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export const EditNote = ({
  editText,
  editOpen,
  handleEditMode,
  handeUpdateNote,
}) => {
  const [open, setOpen] = React.useState(editOpen);
  //const [text, setText] = React.useState(editText);
  const [noteText, setNoteText] = React.useState(editText);
  const CHARACTER_LIMIT = 200;

  const handleChange = (e) => {
    if (CHARACTER_LIMIT - e.target.value.length >= 0) {
      setNoteText(e.target.value);
    }
  };

  // const handleSave = () => {
  //   if (noteText.trim().length > 0) {
  //     handleAddNote(noteText);
  //     setNoteText("");
  //   }
  // };

  const handleClose = () => {
    setOpen(false);
    handleEditMode();
  };

  // const handleChange = (e) => {
  //   setText(e.target.value);
  // };

  const handleUpdate = () => {
    //handeUpdateNote(text);
    handeUpdateNote(noteText);
    handleEditMode();
  };

  return (
    <>
      <div className="note new">
        <textarea
          rows="8"
          cols="10"
          placeholder="Type to add a note..."
          value={noteText}
          onChange={handleChange}
        ></textarea>
        <div className="note-footer">
          <small>{CHARACTER_LIMIT - noteText.length} Remaining</small>
          <button className="save" onClick={handleClose}>
            Close
          </button>
          <button className="save" onClick={handleUpdate}>
            Save
          </button>
        </div>
      </div>
    </>
  );
};
