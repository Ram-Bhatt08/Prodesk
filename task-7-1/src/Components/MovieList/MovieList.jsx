import React from "react";
import MovieCard from "./Components/MovieCard/MovieCard";
import movies from "../data/movies";
import "./MovieList.css";

const MovieList = () => {
  return (
    <div className="movie-list-container">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;

