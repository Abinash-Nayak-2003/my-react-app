import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: "#111", 
      color: "#fff", 
      padding: "50px 40px", 
      borderTop: "2px solid grey",
      fontFamily: "Arial, sans-serif"
    }}>
      
      {/* Footer top section */}
      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        justifyContent: "space-between", 
        gap: "30px", 
        marginBottom: "40px" 
      }}>
        
        {/* About Section */}
        <div style={{ flex: "1 1 250px" }}>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>MovieApp</h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.5", color: "#ccc" }}>
            Your ultimate movie hub! Explore trending, popular, and classic movies with trailers, ratings, and categories.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1 1 150px" }}>
          <h4 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/about" style={linkStyle}>About Us</a></li>
            <li><a href="/contact" style={linkStyle}>Contact Us</a></li>
            <li><a href="/search" style={linkStyle}>Search</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div style={{ flex: "1 1 200px" }}>
          <h4 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>Categories</h4>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
            <li><a href="/category/action" style={linkStyle}>Action</a></li>
            <li><a href="/category/comedy" style={linkStyle}>Comedy</a></li>
            <li><a href="/category/romance" style={linkStyle}>Romance</a></li>
            <li><a href="/category/horror" style={linkStyle}>Horror</a></li>
            <li><a href="/category/kids" style={linkStyle}>Kids</a></li>
            <li><a href="/category/anime" style={linkStyle}>Anime</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div style={{ flex: "1 1 200px", textAlign: "center" }}>
          <h4 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>Follow Us</h4>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", fontSize: "1.8rem" }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={socialLinkStyle}><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={socialLinkStyle}><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={socialLinkStyle}><FaInstagram /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={socialLinkStyle}><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div style={{ 
        borderTop: "1px solid grey", 
        paddingTop: "20px", 
        textAlign: "center", 
        fontSize: "0.9rem", 
        color: "#ccc"
      }}>
        © 2025 MovieApp. All Rights Reserved.
      </div>
    </footer>
  );
}

// Common link style
const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  transition: "color 0.3s",
  cursor: "pointer",
  fontWeight: "500"
};

const socialLinkStyle = {
  color: "#fff",
  transition: "color 0.3s",
  cursor: "pointer",
};

