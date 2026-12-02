import { useNotes } from "../context/NotesContect";
import Messages from "./Messages";
function NoteStatus() {
  const notes = useNotes();
  const allNote = notes.length;
  const completedNote = notes.filter((n) => n.completed).length;
  const unCompleted = allNote - completedNote;
  if (!allNote)
    return (
      <Messages>
        <span>no notes has already added</span>
      </Messages>
    );
  return (
    <ul className="note-status">
      <li>
        All<span>{allNote}</span>
      </li>
      <li>
        Open<span>{unCompleted}</span>
      </li>
      <li>
        Completed<span>{completedNote}</span>
      </li>
    </ul>
  );
}

export default NoteStatus;
