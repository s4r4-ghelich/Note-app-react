import { useDispatch, useNotes } from "../context/NotesContect";

function NoteList({ sortBy }) {
  const notes = useNotes();
  let sortedNotes = notes;
  if (sortBy === "eirliest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(a.creatAt) - new Date(b.creatAt),
    );
  if (sortBy === "latest")
    sortedNotes = [...notes].sort(
      (a, b) => new Date(b.creatAt) - new Date(a.creatAt),
    );

  if (sortBy === "completed")
    sortedNotes = [...notes].sort(
      (a, b) => Number(b.completed) - Number(a.completed),
    );
  return (
    <div className="note-list">
      {sortedNotes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </div>
  );
}
export default NoteList;
function NoteItem({ note }) {
  const dispatch = useDispatch();
  const option = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return (
    <div className={`note-item ${note.completed ? "completed" : ""}`}>
      <div className="note-item__header">
        <div>
          <p className="title">{note.title}</p>
          <p className="desc">{note.description}</p>
        </div>
        <div className="actions">
          <button
            onClick={() => dispatch({ type: "deletNote", peyload: note.id })}
          >
            ❌
          </button>
          <input
            type="checkbox"
            id={note.id}
            value={note.id}
            onChange={(e) => {
              const notId = Number(e.target.value);
              dispatch({ type: "completedCheck", peyload: notId });
            }}
            checked={note.completed}
          />
        </div>
      </div>
      <div className="note-item__footer">
        {new Date(note.creatAt).toLocaleDateString("en-US", option)}
      </div>
    </div>
  );
}
