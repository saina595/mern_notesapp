# MERN Stack Notes Application

A full stack web application built using MongoDB, Express.js, React, and Node.js (MERN stack) that allows users to create, view, edit, and delete personal notes.

## Features

- Create new notes with a title and content
- View all saved notes in a list
- Edit existing notes
- Delete notes
- Notes are persisted in a MongoDB database, so data remains available across sessions

## Tech Stack

**Frontend:** React (Vite), Axios
**Backend:** Node.js, Express.js
**Database:** MongoDB (via Mongoose ODM)

## Project Structure

## 🗂 Project Structure

```
mern-notes-app/
├── backend/
│ ├── models/ # Mongoose schema for Notes
│ ├── routes/ # REST API routes (CRUD operations)
│ ├── server.js # Express server entry point
│ └── package.json
└── frontend/
├── src/
│ ├── App.jsx # Main React component
│ └── main.jsx # React entry point
└── package.json
```

## API Endpoints

| Method | Endpoint          | Description         |
|--------|-------------------|----------------------|
| GET    | /api/notes        | Fetch all notes      |
| POST   | /api/notes        | Create a new note     |
| PUT    | /api/notes/:id     | Update an existing note |
| DELETE | /api/notes/:id     | Delete a note         |

## How to Run

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` and the backend on `http://localhost:5000`.

## Author
Saina