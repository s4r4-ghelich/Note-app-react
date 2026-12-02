import "./App.css";
import { useState } from "react";
import AddNewNote from "./components/AddNewNote";
import NoteList from "./components/NoteList";
import NoteStatus from "./components/NoteStatus";
import NoteHeader from "./components/NoteHeader";
import { NotesProvider } from "./context/NotesContect";

function App() {
  const [sortBy, setSortBy] = useState("latest");

  // const handelNote = (newNote) => {
  //   dispatch({ type: "addNote", peyload: newNote });
  // };
  // const handelDeleteNote = (id) => dispatch({ type: "deletNote", peyload: id });
  // const handelCheckedNote = (e) => {
  //   const notId = Number(e.target.value);
  //   dispatch({ type: "completedCheck", peyload: notId });
  // };

  return (
    <NotesProvider>
      <div className="container">
        <NoteHeader sortBy={sortBy} onSort={(e) => setSortBy(e.target.value)} />
        <div className="note-app">
          <AddNewNote />
          <div className="note-container">
            <NoteStatus />
            <NoteList sortBy={sortBy} />
          </div>
        </div>
      </div>
    </NotesProvider>
  );
}

export default App;
