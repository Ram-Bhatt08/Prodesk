import React from "react";
import moviesData from "../../data/movies";
import MovieCard from "../MovieCard/MovieCard";

const Home = ({ searchQuery }) => {
  const filteredMovies = moviesData.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "2rem",
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))
      ) : (
        <p style={{ color: "#fff" }}>No movies found.</p>
      )}
    </div>
  );
};

export default Home;

