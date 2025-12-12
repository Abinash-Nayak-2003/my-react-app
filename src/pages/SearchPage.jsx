import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, BASE_URL } from "../api.js";
import MovieList from "../components/MovieList.jsx";

export default function SearchPage() {
  const { query } = useParams();  // Get search text from URL
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;

    const fetchSearch = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/search/movie?query=${query}&api_key=${API_KEY}`
        );
        const data = await res.json();
        setResults(data.results);
      } catch (error) {
        console.log("Search error:", error);
      }
    };

    fetchSearch();
  }, [query]);

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>
        Search Results for: <span style={{ color: "orange" }}>{query}</span>
      </h2>

      {results.length > 0 ? (
        <MovieList title="Results" movies={results} />
      ) : (
        <p>No movies found.</p>
      )}
    </div>
  );
}
