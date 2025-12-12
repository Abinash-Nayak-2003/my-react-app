import React, { useEffect, useState } from "react";
import { API_KEY, BASE_URL } from "../api.js";
import MovieModal from "./MovieModal.jsx";
import "./HeroBanner.css";

export default function HeroBanner() {
  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies
  useEffect(() => {
    fetch(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovies(data.results.slice(0, 10)));
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (!movies.length) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [movies]);

  if (!movies.length) return null;

  const current = movies[index];

  return (
    <div className="hero-banner">

      {/* BACKGROUND IMAGE WITH FALLBACK */}
      <img
        src={`https://image.tmdb.org/t/p/original${
          current.backdrop_path || current.poster_path
        }`}
        alt={current.title}
        className="banner-img fade-slide"
        onClick={() => setSelectedMovie(current.id)}
      />

      {/* CONTENT */}
      <div className="banner-content fade-content">
        <h1>{current.title}</h1>
        <p>{current.overview?.substring(0, 120)}...</p>

        <div className="banner-buttons">
          <button
            className="banner-btn"
            onClick={() => setSelectedMovie(current.id)}
          >
            ▶ Watch Trailer
          </button>

          <button
            className="banner-info-btn"
            onClick={() => setSelectedMovie(current.id)}
          >
            ℹ Info
          </button>
        </div>
      </div>

      {/* MOVIE MODAL */}
      {selectedMovie && (
        <MovieModal
          movieId={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
