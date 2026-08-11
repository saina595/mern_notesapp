// This is the "R" in MERN - React
// This single component handles everything: fetching notes, adding, editing, deleting.
// Kept intentionally simple - one component, no routing, no extra libraries.

import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/notes";

function App() {
  // "notes" holds the list of notes fetched from the backend
  const [notes, setNotes] = useState([]);

  // These hold whatever the user is currently typing in the form
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // If we are editing an existing note, we store its id here.
  // If it's null, we know the form is for creating a NEW note.
  const [editingId, setEditingId] = useState(null);

  // useEffect with an empty [] dependency array = "run this once, when the page loads"
  useEffect(() => {
    fetchNotes();
  }, []);

  // READ - get all notes from backend
  const fetchNotes = async () => {
    try {
      const res = await axios.get(API_URL);
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  // Runs when the form is submitted - decides whether to CREATE or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from refreshing (default form behavior)

    if (!title.trim() || !content.trim()) return; // simple validation

    try {
      if (editingId) {
        // UPDATE - an existing note
        await axios.put(`${API_URL}/${editingId}`, { title, content });
        setEditingId(null);
      } else {
        // CREATE - a brand new note
        await axios.post(API_URL, { title, content });
      }

      setTitle("");
      setContent("");
      fetchNotes(); // refresh the list so the UI shows the latest data
    } catch (err) {
      console.error("Error saving note:", err);
    }
  };

  // DELETE - remove a note by id
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  // Fill the form with an existing note's data so the user can edit it
  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note._id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  return (
    <div style={styles.container}>
      <h1>📝 My Notes App</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.textarea}
        />
        <div>
          <button type="submit" style={styles.button}>
            {editingId ? "Update Note" : "Add Note"}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancelEdit} style={styles.cancelButton}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div style={styles.notesList}>
        {notes.length === 0 && <p>No notes yet. Add one above!</p>}

        {notes.map((note) => (
          <div key={note._id} style={styles.noteCard}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div>
              <button onClick={() => handleEdit(note)} style={styles.editButton}>
                Edit
              </button>
              <button onClick={() => handleDelete(note._id)} style={styles.deleteButton}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Plain inline styles - kept simple, no CSS framework needed
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
    padding: "0 20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "10px",
  },
  cancelButton: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#999",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  notesList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  noteCard: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
  },
  editButton: {
    padding: "6px 12px",
    marginRight: "10px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 12px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default App;
