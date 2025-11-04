import React, { useState } from "react";
import MovieList from "./components/MovieList";
import BookingForm from "./components/BookingForm";
import BookingHistory from "./components/BookingHistory";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="App">
      <h1>🎬 Movie Booking System</h1>

      {/* Movie list */}
      <MovieList onSelectMovie={setSelectedMovie} />

      {/* Booking form */}
      <BookingForm selectedMovie={selectedMovie} />

      {/* Booking history */}
      <BookingHistory />
    </div>
  );
}

export default App;
