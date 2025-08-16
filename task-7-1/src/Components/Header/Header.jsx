// Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

const Header = ({ onSearch }) => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        Book My Movies.com
      </Link>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search movies..."
          className={styles.searchInput}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </header>
  );
};

export default Header;

