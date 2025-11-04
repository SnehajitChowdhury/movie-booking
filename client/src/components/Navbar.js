import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">🎞 Movie Booking</h2>
      <ul>
        <li><Link to="/">Movies</Link></li>
        <li><Link to="/history">Booking History</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
