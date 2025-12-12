import React, { useState, useEffect } from "react";
import { API_KEY, BASE_URL } from "../api.js";
import "./MovieModal.css";

export default function MovieModal({ movieId, onClose }) {
  const [trailer, setTrailer] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    if (!movieId) return;

    // Fetch movie details
    fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovieDetails(data));

    // Fetch trailer
    fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        const ytTrailer = data.results.find(
          v => v.site === "YouTube" && v.type === "Trailer"
        );
        setTrailer(ytTrailer);
      });

    // Fetch cast
    fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setCast(data.cast.slice(0, 10))); // top 10 actors
  }, [movieId]);

  if (!movieDetails) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="modal-close" onClick={onClose}>✖</button>

        {/* Title */}
        <h2 className="modal-title">{movieDetails.title}</h2>

        {/* ⭐ Rating Section */}
        <div className="modal-rating">
          <span className="rating-badge">
            ⭐ {movieDetails.vote_average.toFixed(1)} / 10
          </span>
          <span className="rating-votes">
            ({movieDetails.vote_count} votes)
          </span>
        </div>

        {/* Overview */}
        <p className="modal-overview">{movieDetails.overview}</p>

        {/* Trailer */}
        {trailer ? (
          <iframe
            title="trailer"
            width="100%"
            height="300"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            frameBorder="0"
            allowFullScreen
            className="modal-trailer"
          ></iframe>
        ) : (
          <p className="modal-no-trailer">Trailer not available</p>
        )}

        {/* Cast Section */}
        <h3 className="modal-cast-title">Cast</h3>
        <div className="modal-cast-container">
          {cast.map(actor => (
            <div key={actor.id} className="modal-cast-card">
              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                    : "https://via.placeholder.com/200?text=No+Image"
                }
                alt={actor.name}
                className="modal-cast-img"
              />
              <p className="modal-cast-name">{actor.name}</p>
            </div>
          ))}
        </div>

        {/* Watch Button */}
        <a
          href={`https://www.themoviedb.org/movie/${movieDetails.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="modal-watch-btn"
        >
          Watch on TMDB
        </a>

      </div>
    </div>
  );
}
