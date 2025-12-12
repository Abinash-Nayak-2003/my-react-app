import React, { useState, useEffect } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div
      style={{
        padding: "80px 20px 40px", // extra top padding for fixed navbar
        maxWidth: "700px",
        margin: "auto",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "20px", textAlign: "center" }}>
        Contact Us
      </h1>
      <p
        style={{
          lineHeight: "1.8",
          marginBottom: "40px",
          fontSize: "1.1rem",
          textAlign: "center",
        }}
      >
        Have questions, suggestions, or just want to say hello? Fill out the form
        below and we’ll get back to you as soon as possible.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          backgroundColor: "#1a1a1a",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "12px 15px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
            fontSize: "1rem",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "12px 15px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
            fontSize: "1rem",
          }}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          style={{
            padding: "12px 15px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
            resize: "vertical",
            fontSize: "1rem",
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            backgroundColor: "#e50914",
            padding: "15px",
            border: "none",
            borderRadius: "5px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#ff1a1a")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#e50914")}
        >
          Send Message
        </button>
      </form>

      <div
        style={{
          marginTop: "50px",
          fontSize: "1rem",
          lineHeight: "1.6",
          textAlign: "center",
        }}
      >
        <p>
          Email:{" "}
          <a
            href="mailto:abinashn058@gmail.com"
            style={{ color: "#e50914", textDecoration: "none" }}
          >
            abinashn058@gmail.com
          </a>
        </p>
        <p>
          Phone:{" "}
          <a href="tel:+917894901734" style={{ color: "#e50914", textDecoration: "none" }}>
            +91 7894901734
          </a>
        </p>
        <p>Address: BTM Layout, Bangalore, India</p>
      </div>
    </div>
  );
}
