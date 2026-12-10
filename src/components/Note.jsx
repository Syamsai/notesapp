import "./Note.css";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export const Note = ({ id, text, date, handleEditNote, handleDeleteNote }) => {
  return (
    <>
      <div className="note">
        <span>{text}</span>
        <div className="note-footer">
          <small>{date}</small>
          <div className="note-footer-icons">
            <div className="note-footer-edit">
              <EditIcon onClick={() => handleEditNote(id, text)} />
            </div>
            <div className="note-footer-delete">
              <DeleteIcon onClick={() => handleDeleteNote(id)} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
