// This is the "M" in MERN - MongoDB, via Mongoose
// A "Schema" just describes what fields each Note document will have

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// "Note" here becomes the "notes" collection in MongoDB (Mongoose lowercases + pluralizes it)
module.exports = mongoose.model("Note", noteSchema);
