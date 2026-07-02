import { getNotes } from "../utils/localStorage";
import NoteCard from "../components/NoteCard";
import EmptyState from "../components/EmptyState";

function Notes() {
  const notes = getNotes();

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "white" }}>My Notes</h1>

      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        notes.map((note) => (
          <NoteCard
            key={note.id}
            title={note.title}
            content={note.content}
            category={note.category}
            mood={note.mood}
          />
        ))
      )}
    </div>
  );
}

export default Notes;