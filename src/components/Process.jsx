import React from "react";
import "./Process.css";

function Process() {
  const steps = [
    {
      num: "01",
      title: "Discover & Define",
      desc: "Understanding your business objectives, challenges, and target audience through detailed discussions.",
    },
    {
      num: "02",
      title: "Design & Prototype",
      desc: "Creating wireframes, mockups, and design prototypes for validation before development begins.",
    },
    {
      num: "03",
      title: "Develop & Test",
      desc: "Agile-driven development with continuous testing and performance optimization.",
    },
    {
      num: "04",
      title: "Deploy & Support",
      desc: "Final deployment, client onboarding, and continuous maintenance with regular updates.",
    },
  ];

  return (
    <section className="process-section fade-up">
      <h2 className="section-title">🔁 Our Process</h2>
      <p className="about-intro">Simple. Transparent. Effective.</p>

      <div className="process-grid">
        {steps.map((step, i) => (
          <div key={i} className="process-card float-card">
            <span className="step-num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Process;
