import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./Confirmation.css";

const Confirmation = () => {
  const location = useLocation();
  const { movie, time, seats } = location.state || {};

  return (
    <div className="confirmation-container">
      <h2>Booking Confirmed! 🎉</h2>
      <p><strong>Movie:</strong> {movie}</p>
      <p><strong>Showtime:</strong> {time}</p>
      <p><strong>Seats:</strong> {seats?.join(", ")}</p>
      <Link to="/" className="confirmation-link">Book Another</Link>
    </div>
  );
};

export default Confirmation;
