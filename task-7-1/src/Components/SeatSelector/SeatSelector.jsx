import React from "react";
import "./SeatSelector.css";

const SeatSelector = ({ selectedSeats, onSelect }) => {
  const seats = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="seat-selector">
      {seats.map((seat) => (
        <div
          key={seat}
          onClick={() => onSelect(seat)}
          className={`seat ${selectedSeats.includes(seat) ? "selected" : ""}`}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => { if (e.key === 'Enter') onSelect(seat); }}
          aria-pressed={selectedSeats.includes(seat)}
        >
          {seat}
        </div>
      ))}
    </div>
  );
};

export default SeatSelector;

