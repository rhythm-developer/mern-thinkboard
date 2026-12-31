import express from "express";
import { getNotes, getNote, createNote, updateNote, deleteNote } from "../controllers/notesController.js";
import { validateNote } from "../middleware/validateNote.js";

const router = express.Router();

router.get("/", getNotes);

router.get("/:id", getNote);

router.post("/", validateNote, createNote);

router.put("/:id", validateNote, updateNote);

router.delete("/:id", deleteNote);

export default router;