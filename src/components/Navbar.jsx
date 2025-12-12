import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation(); // get current page path

  const [hover, setHover] = useState({
    home: false,
    about: false,
    contact: false,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() === "") return;
    navigate(`/search/${search}`);
    setSearch("");
  };

  const redBox = {
    backgroundColor: "red",
    padding: "8px 14px",
    borderRadius: "6px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    transition: "0.3s",
  };

  // Function for MovieApp button click
  const handleMovieAppClick = () => {
    if (location.pathname === "/") {
      // If already on Home, scroll to top smoothly
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // If on About/Contact/etc., navigate to Home
      navigate("/");
    }
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px 25px",
        backgroundColor: "#111",
        color: "white",
        border: "2px solid grey",
        borderRadius: "8px",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        boxSizing: "border-box",
        flexWrap: "wrap",
      }}
    >
      {/* LEFT MENU ITEMS */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {/* MovieApp */}
        <div
          onClick={handleMovieAppClick}
          style={{
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "22px",
            backgroundColor: "red",
            color: "white",
            padding: "10px 15px",
            borderRadius: "5px",
          }}
        >
          MovieApp
        </div>

        {/* Home */}
        <div style={redBox}>
          <Link
            to="/"
            style={{ ...linkStyle, color: hover.home ? "black" : "white" }}
            onMouseEnter={() => setHover({ ...hover, home: true })}
            onMouseLeave={() => setHover({ ...hover, home: false })}
          >
            Home
          </Link>
        </div>

        {/* About Us */}
        <div style={redBox}>
          <Link
            to="/about"
            style={{ ...linkStyle, color: hover.about ? "black" : "white" }}
            onMouseEnter={() => setHover({ ...hover, about: true })}
            onMouseLeave={() => setHover({ ...hover, about: false })}
          >
            About Us
          </Link>
        </div>

        {/* Contact Us */}
        <div style={redBox}>
          <Link
            to="/contact"
            style={{ ...linkStyle, color: hover.contact ? "black" : "white" }}
            onMouseEnter={() => setHover({ ...hover, contact: true })}
            onMouseLeave={() => setHover({ ...hover, contact: false })}
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* SEARCH BAR */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search Movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "5px",
            border: "1px solid white",
            width: "220px",
            backgroundColor: "#222",
            color: "white",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "8px 14px",
            backgroundColor: "#ff4444",
            border: "none",
            borderRadius: "5px",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Search
        </button>
      </form>
    </nav>
  );
};

export default Navbar;
