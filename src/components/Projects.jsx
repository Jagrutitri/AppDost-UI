import React from "react";
import "./projects.css";
import beuMate from "../assets/beumate-logo.png";
import wedding from "../assets/TWC Final Logo.jpg";

const Projects = () => {
  return (
    <section className="projects fade-up" id="projects">
      <h2 className="section-title">Our Featured Projects</h2>
      <p className="projects-intro">
        Real solutions for real businesses — explore our successful projects
      </p>

      <div className="projects-grid">
        {/* BEU Mate Project */}
        <div className="project-card float-card">
          <img src={beuMate} alt="BEU Mate" className="project-img" />
          <h3>AI-Powered Educational Platform</h3>
          <h4>BEU Mate - Bihar Engineering</h4>
          <p>
            An AI-powered study companion for B.Tech students offering
            personalized learning, career guidance, and placement preparation.
          </p>
          <div className="tech-stack">
            <span>React Native</span>
            <span>Node.js</span>
            <span>AI/ML</span>
          </div>
          <div className="project-buttons">
            <button>📱 Play Store</button>
            <button>🌐 Website</button>
          </div>
        </div>

        {/* Wedding Portal */}
        <div className="project-card float-card">
          <img src={wedding} alt="Wedding Portal" className="project-img" />
          <h3>Wedding Planning Portal</h3>
          <h4>The Weddings Chapter</h4>
          <p>
            A premium wedding planning platform connecting couples with top
            vendors, venues, and services. Features vendor portfolio, chat, and
            booking management.
          </p>
          <div className="tech-stack">
            <span>PHP</span>
            <span>Laravel</span>
            <span>MySQL</span>
          </div>
          <div className="project-buttons">
            <button>🌐 Website</button>
          </div>
        </div>
      </div>

      <div className="view-all">
        <a href="#opensource">View All Projects →</a>
      </div>
    </section>
  );
};

export default Projects;
