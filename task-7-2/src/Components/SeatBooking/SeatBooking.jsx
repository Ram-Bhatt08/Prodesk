import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import movies from "../../data/movies";
import SeatSelector from "../SeatSelector/SeatSelector";
import "./SeatBooking.css";

const SeatBooking = () => {
  const { id, time } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatSelect = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const handleConfirm = () => {
    navigate("/confirmation", {
      state: {
        movie: movie.title,
        time,
        seats: selectedSeats,
      },
    });
  };

  return (
    <div className="seat-booking-container">
      <h2>Booking for {movie.title}</h2>
      <p>Time: {time}</p>
      <SeatSelector selectedSeats={selectedSeats} onSelect={handleSeatSelect} />
      <button onClick={handleConfirm} disabled={selectedSeats.length === 0}>
        Confirm Booking
      </button>
    </div>
  );
};

export default SeatBooking;

