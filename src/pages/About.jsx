import React, { useEffect } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function About() {
  // Scroll to top when the page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        padding: "80px 20px 40px", // extra top padding for fixed navbar
        maxWidth: "900px",
        margin: "auto",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "20px", textAlign: "center" }}>
        About MovieApp
      </h1>

      <p
        style={{
          lineHeight: "1.8",
          marginBottom: "40px",
          fontSize: "1.1rem",
          textAlign: "center",
        }}
      >
        Welcome to <strong>MovieApp</strong> — your ultimate destination for exploring movies.
        Our platform helps you discover trending films, watch trailers, browse categories,
        and stay updated with the latest releases, all powered by the TMDB API.
      </p>

      <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>🎬 What We Offer</h2>
      <ul style={{ lineHeight: "1.8", fontSize: "1.1rem", marginBottom: "30px" }}>
        <li>✔ Browse Trending, Popular, Top Rated & Latest Movies</li>
        <li>✔ Explore movies by categories like Action, Thriller, Romance, Anime, etc.</li>
        <li>✔ Watch HD trailers directly from YouTube</li>
        <li>✔ View detailed movie descriptions</li>
        <li>✔ Smooth Netflix-style scrolling UI</li>
        <li>✔ Search movies instantly</li>
      </ul>

      <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>🚀 Our Mission</h2>
      <p style={{ lineHeight: "1.8", fontSize: "1.1rem", marginBottom: "30px" }}>
        Our goal is to create a beautiful and simple platform where movie lovers can browse 
        and enjoy movie content with ease.  
        We focus on <strong>clean UI, fast performance, and accurate movie information</strong>.
      </p>

      <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>👨‍💻 Technology Used</h2>
      <ul style={{ lineHeight: "1.8", fontSize: "1.1rem", marginBottom: "30px" }}>
        <li>✔ React JS (Vite)</li>
        <li>✔ TMDB Movie API</li>
        <li>✔ React Router for navigation</li>
        <li>✔ Modern UI components</li>
      </ul>

      <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>📌 Future Plans</h2>
      <ul style={{ lineHeight: "1.8", fontSize: "1.1rem", marginBottom: "30px" }}>
        <li>⭐ User login and playlists</li>
        <li>⭐ TV Shows support</li>
        <li>⭐ Watchlist & Favourites</li>
        <li>⭐ Dark mode customization</li>
      </ul>

      <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>🌐 Follow Us</h2>
      <p style={{ fontSize: "1.1rem", marginBottom: "15px" }}>
        Stay connected with MovieApp on social media for the latest updates and movie news!
      </p>
      <div style={{ display: "flex", gap: "20px", fontSize: "1.5rem" }}>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
          <FaFacebookF />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
          <FaTwitter />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
          <FaInstagram />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>
          <FaYoutube />
        </a>
      </div>

      <p style={{ marginTop: "40px", fontSize: "1.1rem", textAlign: "center" }}>
        Thank you for visiting MovieApp! We hope you enjoy browsing movies as much as we enjoyed building this platform.
      </p>
    </div>
  );
}
