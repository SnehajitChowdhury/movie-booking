import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

const MovieList = ({ onSelectMovie }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/movies`).then((res) => {
      setMovies(res.data);
    });
  }, []);

  return (
    <div className="movie-list">
      <h2>Available Movies</h2>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            🎥 <strong>{movie.title}</strong> ({movie.genre})
            <button onClick={() => onSelectMovie(movie)}>Book</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieList;
