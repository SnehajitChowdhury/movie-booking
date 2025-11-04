import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ✅ Get all movies
router.get("/", (req, res) => {
  const query = "SELECT * FROM movies";
  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error fetching movies:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});

export default router;