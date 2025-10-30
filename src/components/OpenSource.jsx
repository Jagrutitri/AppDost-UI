import React from "react";
import "./opensource.css";

const OpenSource = () => {
  return (
    <section className="opensource fade-up" id="opensource">
      <h2 className="section-title">Open Source & Innovation Projects</h2>
      <p className="opensource-intro">
        Explore our contributions to AI, automation, and educational technology
      </p>

      <div className="opensource-grid">
        {[
          {
            icon: "🤖",
            title: "DeepFake Detection",
            subtitle: "AI/ML Summer Internship Project",
            stack: "AI/ML · Jupyter",
            desc: "Advanced deep learning model for detecting manipulated media using computer vision and neural networks.",
          },
          {
            icon: "🐍",
            title: "NooBot",
            subtitle: "Intelligent Python Automation Bot",
            stack: "Python Automation",
            desc: "Smart automation bot built with Python for task scheduling, data processing, and intelligent workflow automation.",
          },
          {
            icon: "📚",
            title: "EduTools",
            subtitle: "Educational Web Platform",
            stack: "HTML/CSS · Education",
            desc: "Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.",
          },
          {
            icon: "💬",
            title: "DialogFlow Chatbot",
            subtitle: "Conversational AI Assistant",
            stack: "DialogFlow · NLP",
            desc: "Intelligent chatbot using Google's DialogFlow ES for natural language processing and automated customer support.",
          },
        ].map((proj, index) => (
          <div className="opensource-card float-card" key={index}>
            <div className="icon">{proj.icon}</div>
            <h3>{proj.title}</h3>
            <h4>{proj.subtitle}</h4>
            <p>{proj.desc}</p>
            <span className="stack">{proj.stack}</span>
            <button>View on GitHub →</button>
          </div>
        ))}
      </div>

      <div className="cta">
        <h3>Interested in working with us on your next project?</h3>
        <button>Start Your Project →</button>
      </div>
    </section>
  );
};

export default OpenSource;
