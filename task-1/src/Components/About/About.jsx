import React from 'react';
import './About.css'; // Optional: you can skip this or create it for styling

function About() {
  return (
    <div className="about-page">
      <h2>🎬 About This App</h2>
      <p>
        Welcome to the React Movie Cards App! This application is built with React.js and showcases a collection
        of movie cards.
      </p>
      <ul>
        <li>🔍 Search movies by title</li>
        <li>⭐ Filter movies by rating</li>
        <li>🌙 Toggle between light and dark themes</li>
        <li>🧭 Navigate between pages using React Router</li>
      </ul>
      <p>
        This project is designed for learning purposes and demonstrates core React features like components,
        props, state, hooks, routing, and conditional rendering.
      </p>
    </div>
  );
}

export default About;

