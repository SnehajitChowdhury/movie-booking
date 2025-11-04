import express from "express";
import con from "../config/db.js";

const router = express.Router();

// ✅ Book a movie
router.post("/book", async (req, res) => {
  try {
    const { user_name, movie_id, seats } = req.body;

    if (!user_name || !movie_id || !seats) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Insert booking
    const [result] = await con.query(
      "INSERT INTO bookings (user_name, movie_id, seats) VALUES (?, ?, ?)",
      [user_name, movie_id, seats]
    );

    res
      .status(200)
      .json({ message: "Booking successful", bookingId: result.insertId });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Error booking movie" });
  }
});

// ✅ Get all bookings with movie titles
router.get("/", async (req, res) => {
  try {
    const [rows] = await con.query(`
      SELECT 
        b.id,
        b.user_name,
        b.movie_id,
        m.title AS movie_title,
        b.seats,
        b.booked_at,
        b.booking_time
      FROM bookings b
      LEFT JOIN movies m ON b.movie_id = m.id
      ORDER BY b.id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

export default router;
