// src/pages/CategoryPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, BASE_URL } from "../api.js";
import MovieModal from "../components/MovieModal.jsx"; // optional if you have modal
import "./CategoryPage.css"; // we'll add CSS below

export default function CategoryPage() {
  const { genreId, genreName } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1); // pagination
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMovies([]); // clear when genre changes
    setPage(1);
  }, [genreId]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        // TMDB returns 20 results per page by default; we fetch the page number
        const res = await fetch(
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
        );
        const data = await res.json();
        // Append results (allow infinite scroll / load more)
        setMovies(prev => [...prev, ...(data.results || [])]);
      } catch (err) {
        console.error("Category fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [genreId, page]);

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ color: "#fff", marginBottom: 12 }}>{decodeURIComponent(genreName)} Movies</h1>

      <div className="category-grid">
        {movies.map((m) => (
          <div key={m.id} className="category-card" onClick={() => setSelectedMovie(m.id)}>
            <img src={`https://image.tmdb.org/t/p/w300${m.poster_path || m.backdrop_path}`} alt={m.title}/>
            <div className="cat-title">{m.title}</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 18 }}>
        <button
          className="load-more-btn"
          onClick={() => setPage(prev => prev + 1)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load more"}
        </button>
      </div>

      {selectedMovie && (
        <MovieModal movieId={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}
