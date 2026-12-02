import { useNotes } from "../context/NotesContect";

function NoteHeader({ sortBy, onSort }) {
  const notes = useNotes();

  return (
    <div className="note-header">
      <h1>MY NOTES ({notes.length})</h1>
      <select value={sortBy} onChange={onSort}>
        <option value="latest">sort based on the latest note</option>
        <option value="eirliest">sort based on the eirliest note</option>
        <option value="completed">sort based on the completed note</option>
      </select>
    </div>
  );
}

export default NoteHeader;
