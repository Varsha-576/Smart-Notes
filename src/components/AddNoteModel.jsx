import { useState } from "react";
import { validateNote } from "../utils/validation";
import { saveNotes, getNotes } from "../utils/localStorage";

function AddNoteModel() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const error = validateNote(title, content);

    if (error) {
      alert(error);
      return;
    }

    const notes = getNotes();
    
    const newNote = {
      id: Date.now(),
      title,
      content,
      category: "General",
      mood: "😊",
      completed: false,
    };

    notes.push(newNote);
    saveNotes(notes);

    alert("✅ Note Added Successfully");

    setTitle("");
    setContent("");
  }

  return (
    <div
      style={{
        background: "#1E293B",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px",
        color: "white",
      }}
    >
      <h2>Add New Note</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
           width: "100%",
           padding: "12px",
  
           marginBottom: "12px",
           background: "#1B2550",
           color: "#FFFFFF",
           border: "1px solid #374151",
           borderRadius: "10px",
           outline: "none",
         }}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
         style={{
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  background: "#1B2550",
  color: "#FFFFFF",
  border: "1px solid #374151",
  borderRadius: "10px",
  outline: "none",
  resize: "none",
}}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#3B82F6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Add Note
        </button>
      </form>
    </div>
  );
}

export default AddNoteModel;