import React from "react";
import "./Technologies.css";

function Technologies() {
  const techs = [
    "React.js", "Next.js", "Vite", "Node.js", "Express.js",
    "MongoDB", "MySQL", "Firebase", "Python", "Django",
    "Tailwind CSS", "Bootstrap", "AWS", "Figma", "GitHub",
  ];

  return (
    <section className="technologies-section fade-up">
      <h2 className="section-title">⚙️ Technologies We Use</h2>
      <p className="about-intro">Modern, Scalable, and Reliable</p>

      <div className="tech-grid">
        {techs.map((tech, i) => (
          <div key={i} className="tech-card float-card">
            {tech}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Technologies;
