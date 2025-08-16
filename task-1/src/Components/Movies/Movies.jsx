import React, { useState, useEffect, useMemo } from 'react';
import MovieCard from '../MovieCard/MovieCard';
import movieData from '../Data/movies.js';
import Navbar from '../Navbar/Navbar';
import './Movies.css';

function Movies() {
  const [filteredMovies, setFilteredMovies] = useState(movieData);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const normalize = (str) =>
    str?.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  // Search function across title, cast, genre, year
  const searchMovies = useMemo(() => {
    return (query) => {
      const cleaned = normalize(query);
      if (!cleaned) return movieData;

      const terms = cleaned.split(/\s+/);
      return movieData.filter((movie) => {
        const content = [
          normalize(movie.title),
          normalize(movie.genre),
          normalize(movie.year?.toString()),
          ...(movie.cast || []).map(normalize),
        ].join(' ');

        return terms.every((term) => content.includes(term));
      });
    };
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const delay = setTimeout(() => {
      const result = searchMovies(searchQuery);
      setFilteredMovies(result);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(delay);
  }, [searchQuery, searchMovies]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle('dark-mode', newMode);
    localStorage.setItem('darkMode', newMode);
  };

  useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    setDarkMode(saved);
    document.body.classList.toggle('dark-mode', saved);
  }, []);

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Navbar 
        toggleTheme={toggleTheme} 
        darkMode={darkMode} 
        onSearch={handleSearch} 
      />

      <div className="movies-container">
        {isLoading ? (
          <div className="loading-spinner"></div>
        ) : filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={`${movie.id}-${movie.title}`}
              movie={movie}
              darkMode={darkMode}
            />
          ))
        ) : (
          <div className="no-results">
            <h3>No movies found matching your search</h3>
            <p>Try searching by title, actor, genre, or year</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Movies;

