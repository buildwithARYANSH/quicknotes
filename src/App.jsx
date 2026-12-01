import React, { useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");

  function loadNotes() {
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data));
  }

  function saveNote(event) {
    event.preventDefault();
    if (!title.trim()) return;
    fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((res) => res.json())
      .then((created) => {
        setNotes((prev) => [...prev, created]);
        setTitle("");
      });
  }

  return (
    <main>
      <h1>QuickNotes</h1>
      <button onClick={loadNotes}>Refresh Notes</button>
      <form onSubmit={saveNote}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Write a note..."
        />
        <button type="submit">Add Note</button>
      </form>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>{n.title}</li>
        ))}
      </ul>
    </main>
  );
}
