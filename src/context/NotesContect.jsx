import { createContext, useContext, useReducer } from "react";

const NotesContext = createContext(null);
const DispatchContext = createContext(null);
function noteReducer(state, { type, peyload }) {
  switch (type) {
    case "addNote": {
      return [...state, peyload];
    }

    case "deletNote": {
      return state.filter((note) => note.id !== peyload);
    }

    case "completedCheck": {
      return state.map((note) =>
        note.id === peyload ? { ...note, completed: !note.completed } : note
      );
    }
    default:
      throw new Error("UNOWN ERROR" + type);
  }
}
export function NotesProvider({ children }) {
  const [notes, dispatch] = useReducer(noteReducer, []);
  console.log(notes);

  return (
    <DispatchContext.Provider value={dispatch}>
      <NotesContext.Provider value={notes}>{children}</NotesContext.Provider>
    </DispatchContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}
export function useDispatch() {
  return useContext(DispatchContext);
}
