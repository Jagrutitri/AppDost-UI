import React from "react";
import "./Culture.css";

function Culture() {
  const values = [
    "🎯 Innovation First - Encouraging creative problem-solving",
    "🤝 Collaborative Environment - Cross-functional teamwork",
    "📚 Continuous Learning - Regular training & workshops",
    "🌱 Growth Mindset - Diverse projects & new technologies",
    "⚖️ Work-Life Balance - Flexible arrangements",
    "🏆 Recognition & Rewards - Celebrating achievements",
  ];

  return (
    <section className="culture-section fade-up">
      <h2 className="section-title">👥 Work Culture & Values</h2>
      <p className="about-intro">At AppDost, we believe in:</p>

      <div className="culture-grid">
        {values.map((v, i) => (
          <div key={i} className="culture-card float-card">
            <p>{v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Culture;
