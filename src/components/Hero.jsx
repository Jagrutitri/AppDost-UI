import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero fade-up">
      <div className="hero-content">
        <h1>
          Transform Your <span>Ideas</span> Into Digital Reality
        </h1>
        <p>
          Your trusted partner for comprehensive IT solutions. From mobile apps
          to enterprise software, we bring innovation and excellence to every
          project with our expert team of developers.
        </p>
        <div className="hero-buttons">
          <button className="hero-btn">Explore Our Services</button>
          <button className="hero-btn-outline">Get Free Consultation</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
