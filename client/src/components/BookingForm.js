import React, { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

const BookingForm = ({ selectedMovie }) => {
  const [formData, setFormData] = useState({
    user_name: "",
    movie_id: "",
    seats: "",
  });
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/movies`).then((res) => {
      setMovies(res.data);
    });
  }, []);

  useEffect(() => {
    if (selectedMovie) {
      setFormData((prev) => ({
        ...prev,
        movie_id: selectedMovie.id,
      }));
    }
  }, [selectedMovie]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/api/bookings/book`, formData);
      alert("🎟️ Booking successful!");
      setFormData({ user_name: "", movie_id: "", seats: "" });
    } catch (err) {
      console.error(err);
      alert("Error booking movie");
    }
  };

  return (
    <div className="booking-form">
      <h2>Book a Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          value={formData.user_name}
          onChange={handleChange}
          required
        />

        <select
          name="movie_id"
          value={formData.movie_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Movie</option>
          {movies.map((movie) => (
            <option key={movie.id} value={movie.id}>
              {movie.title}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="seats"
          placeholder="Number of Seats"
          value={formData.seats}
          onChange={handleChange}
          required
        />

        <button type="submit">Book Movie</button>
      </form>
    </div>
  );
};

export default BookingForm;
