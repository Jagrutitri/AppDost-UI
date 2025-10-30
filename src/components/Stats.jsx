import React from "react";
import "./Stats.css";

function Stats() {
  const data = [
    { icon: "💻", number: "10+", label: "Web Projects" },
    { icon: "📱", number: "4+", label: "Android Apps" },
    { icon: "🎯", number: "1", label: "CRM Project" },
    { icon: "🚀", number: "2025", label: "Founded Year" },
  ];

  return (
    <section className="stats-section fade-up">
      {data.map((item, index) => (
        <div className="stat-card float-card" key={index}>
          <h2>{item.icon}</h2>
          <h3>{item.number}</h3>
          <p>{item.label}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;
