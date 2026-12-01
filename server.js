import express from "express";

const app = express();
app.use(express.json());

let notes = [
  { id: 1, title: "Welcome to QuickNotes", body: "Add your first note above." },
];

function listNotes(req, res) {
  res.json(notes);
}

function createNote(req, res) {
  const { title, body } = req.body || {};
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const note = { id: Date.now(), title, body: body || "" };
  notes.push(note);
  return res.status(201).json(note);
}

function deleteNote(req, res) {
  const id = Number(req.params.id);
  notes = notes.filter((item) => item.id !== id);
  res.json({ deleted: id });
}

app.get("/api/notes", listNotes);
app.post("/api/notes", createNote);
app.delete("/api/notes/:id", deleteNote);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`QuickNotes server listening on port ${PORT}`);
});
