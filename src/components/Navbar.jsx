import React, { useState } from "react";
import logo from "../assets/appdost-logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <img src={logo} alt="AppDost Logo" />
          <h2>AppDost</h2>
        </div>

        <div
          className={`nav-links ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#careers">Careers</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
