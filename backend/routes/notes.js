import express from "express";
import Note from "../models/Note.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Add note
router.post("/", protect, async (req, res) => {
  try {
    const note = await Note.create({
      userId: req.user._id,
      content: req.body.content,
    });
    req.io.to(req.user._id.toString()).emit("note_added", note); // realtime
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Fetch notes with pagination
router.get("/", protect, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  try {
    const notes = await Note.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ items: notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
