import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings");
        console.log("Fetched bookings:", res.data);
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching booking history:", err);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container" style={{ marginTop: "30px" }}>
      <h2 style={{ textAlign: "center" }}>🎟️ Booking History</h2>

      {bookings.length === 0 ? (
        <p style={{ textAlign: "center" }}>No bookings yet.</p>
      ) : (
        <table
          style={{
            width: "80%",
            margin: "20px auto",
            borderCollapse: "collapse",
            border: "1px solid #ccc",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>#</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>User Name</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Movie ID</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Seats</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Booking Time</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Booked At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={b.id}>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>{i + 1}</td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {b.user_name || "Unknown"}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>{b.movie_id}</td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>{b.seats}</td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {b.booking_time
                    ? new Date(b.booking_time).toLocaleString()
                    : "N/A"}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                  {new Date(b.booked_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BookingHistory;
