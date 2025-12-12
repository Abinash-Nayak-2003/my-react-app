import React, { useEffect, useState } from "react";
import { API_KEY, BASE_URL } from "../api.js";
import { Link } from "react-router-dom";

import HeroBanner from "../components/HeroBanner.jsx";
import MovieList from "../components/MovieList.jsx";

export default function Home() {
  const [popular, setPopular] = useState([]);
  const [trending, setTrending] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [topRated, setTopRated] = useState([]);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const popularRes = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
        const popularData = await popularRes.json();
        setPopular(popularData.results.slice(0, 20));

        const trendingRes = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
        const trendingData = await trendingRes.json();
        setTrending(trendingData.results.slice(0, 20));

        const nowPlayingRes = await fetch(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}`);
        const nowPlayingData = await nowPlayingRes.json();
        setNowPlaying(nowPlayingData.results.slice(0, 20));

        const topRatedRes = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);
        const topRatedData = await topRatedRes.json();
        setTopRated(topRatedData.results.slice(0, 20));
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovies();
  }, []);

  // Button style for categories
  const btnStyle = {
    padding: "10px 18px",
    borderRadius: "30px",
    background: "#eb1111ff",
    color: "white",
    fontSize: "14px",
    textDecoration: "none",
    border: "1px solid #444",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        paddingTop: "80px", // extra top padding for fixed navbar
        paddingLeft: "20px",
        paddingRight: "20px",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* 🔥 FULLSCREEN HERO BANNER */}
      <HeroBanner />

      {/* ⭐ CATEGORY SECTION */}
      <div style={{ padding: "16px 0" }}>
        <h3 style={{ color: "white", marginBottom: 10, textAlign: "center" }}>Categories</h3>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/category/28/Action" style={btnStyle}>Action</Link>
          <Link to="/category/35/Comedy" style={btnStyle}>Comedy</Link>
          <Link to="/category/10749/Romance" style={btnStyle}>Romance</Link>
          <Link to="/category/53/Thriller" style={btnStyle}>Thriller</Link>
          <Link to="/category/16/Animation" style={btnStyle}>Kids</Link>
          <Link to="/category/878/Sci-Fi" style={btnStyle}>Sci-Fi</Link>
          <Link to="/category/27/Horror" style={btnStyle}>Horror</Link>
          <Link to="/category/99/Documentary" style={btnStyle}>Documentary</Link>
          <Link to="/category/18/Drama" style={btnStyle}>Drama</Link>
          <Link to="/category/36/History" style={btnStyle}>History</Link>
          <Link to="/category/10402/Music" style={btnStyle}>Music</Link>
          <Link to="/category/9648/Mystery" style={btnStyle}>Mystery</Link>
          <Link to="/category/10751/Family" style={btnStyle}>Family</Link>
          <Link to="/category/80/Crime" style={btnStyle}>Crime</Link>
          <Link to="/category/10770/TV-Movie" style={btnStyle}>TV Movie</Link>
        </div>
      </div>

      {/* ⭐ Movie Sections */}
      <MovieList title="Trending Movies" movies={trending} />
      <MovieList title="Popular Movies" movies={popular} />
      <MovieList title="Now Playing" movies={nowPlaying} />
      <MovieList title="Top Rated Movies" movies={topRated} />
    </div>
  );
}
