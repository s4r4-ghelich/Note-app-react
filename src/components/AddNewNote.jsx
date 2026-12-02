import { useState } from "react";
import { useDispatch } from "../context/NotesContect";

function AddNewNote() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handlerSubmit = (e) => {
    e.preventDefault();
    const newNote = {
      title,
      description,
      id: Date.now(),
      creatAt: new Date().toISOString(),
      completed: false,
    };
    setTitle("");
    setDescription("");
    dispatch({ type: "addNote", peyload: newNote });
  };
  return (
    <div className="add-new-note">
      <h2>add new note</h2>
      <form className="note-form" onSubmit={handlerSubmit}>
        <input
          type="text"
          className="text-field"
          placeholder="note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="text-field"
          placeholder="note description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" className="btn btn--primary ">
          submit
        </button>
      </form>
    </div>
  );
}

export default AddNewNote;
