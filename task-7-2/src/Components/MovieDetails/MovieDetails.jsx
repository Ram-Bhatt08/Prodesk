import React from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../../data/movies";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  return (
    <div className="movie-details-container">
      <h2>{movie.title}</h2>
      <img src={movie.poster} alt={movie.title} />
      <p>{movie.description}</p>
      <h3>Showtimes:</h3>
      <ul>
        {movie.showtimes.map((time) => (
          <li key={time}>
            <Link to={`/book/${movie.id}/${time}`}>{time}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieDetails;
