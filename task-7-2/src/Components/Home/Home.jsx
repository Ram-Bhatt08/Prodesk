import React from "react";
import movies from "../../data/movies";
import MovieCard from "../MovieCard/MovieCard";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default Home;
