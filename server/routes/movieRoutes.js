import express from "express";
import con from "../config/db.js";


const router = express.Router();

// ✅ Get all movies
router.get("/", async (req, res) => {
  try {
    const [rows] = await con.query("SELECT * FROM movies");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching movies:", err);
    res.status(500).json({ message: "Error fetching movies" });
  }
});

// ✅ Book a movie
router.post("/book", async (req, res) => {
  const { movie_id, user_name, seats } = req.body;

  try {
    const [result] = await con.query(
      "INSERT INTO bookings (movie_id, user_name, seats) VALUES (?, ?, ?)",
      [movie_id, user_name, seats]
    );
    res.json({ message: "Booking successful", bookingId: result.insertId });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Error booking movie" });
  }
});

// ✅ Get booking history
router.get("/bookings", async (req, res) => {
  try {
    const [rows] = await con.query(
      `SELECT b.id, b.user_name, b.seats, m.title 
       FROM bookings b 
       JOIN movies m ON b.movie_id = m.id`
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ message: "Error fetching booking history" });
  }
});

export default router;
