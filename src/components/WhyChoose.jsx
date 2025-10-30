import React from "react";
import "./WhyChoose.css";

function WhyChoose() {
  const points = [
    "✅ Complete Lifecycle Expertise — From ideation to deployment and beyond",
    "✅ Cutting-Edge Technology Stack — We work with the latest tools and frameworks",
    "✅ Agile Development Process — Fast iterations, continuous feedback, rapid delivery",
    "✅ Quality-First Approach — Rigorous testing and code reviews ensure excellence",
    "✅ Scalable Solutions — Built to grow with your business",
    "✅ Client-Centric Focus — Your success is our success",
  ];

  return (
    <section className="whychoose-section fade-up">
      <h2 className="section-title">🌟 Why Choose AppDost?</h2>

      <div className="why-grid">
        {points.map((p, i) => (
          <div key={i} className="why-card float-card">
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;
