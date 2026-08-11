// This is the "E" and part of the "N" in MERN - Express running on Node.js
// It starts the server, connects to MongoDB, and wires up our routes

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const notesRoutes = require("./routes/notes");

const app = express();

// Middleware
app.use(cors()); // allows our React frontend (different port) to call this API
app.use(express.json()); // lets us read JSON from request bodies (req.body)

// Routes
app.use("/api/notes", notesRoutes);

// Simple test route
app.get("/", (req, res) => {
  res.send("Notes API is running...");
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB, then start the server only if that succeeds
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
