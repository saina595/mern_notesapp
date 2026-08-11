// This file defines the REST API endpoints for Notes
// REST = a way of naming URLs + HTTP methods so the API is predictable
// GET = read, POST = create, PUT = update, DELETE = delete

const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// @route   GET /api/notes
// @desc    Get all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // newest first
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/notes
// @desc    Create a new note
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/notes/:id
// @desc    Update an existing note by its id
router.put("/:id", async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true } // return the updated document, not the old one
    );
    res.json(updatedNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/notes/:id
// @desc    Delete a note by its id
router.delete("/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
