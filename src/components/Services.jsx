import React from "react";
import "./Services.css";

function Services() {
  const services = [
    {
      title: "Web & Mobile App Development",
      desc: "Custom-built, scalable applications with modern UI/UX and performance optimization for both web and mobile platforms.",
    },
    {
      title: "Software Solutions",
      desc: "End-to-end software engineering services that ensure seamless integration, high quality, and innovative features.",
    },
    {
      title: "Brand Identity & UI Design",
      desc: "We help brands stand out through visual storytelling and clean, user-centered design systems.",
    },
    {
      title: "Automation & AI Integration",
      desc: "Integrate smart automation, AI-driven logic, and data analytics to modernize your workflow.",
    },
    {
      title: "Cloud Deployment & DevOps",
      desc: "Robust deployment pipelines, scalability, and maintenance support for your digital infrastructure.",
    },
    {
      title: "E-commerce & CMS Solutions",
      desc: "Complete digital storefront setup and management, ensuring an engaging, conversion-driven experience.",
    },
  ];

  return (
    <section id="services" className="services-section fade-up">
      <h2 className="section-title">🛠️ Our Services</h2>
      <p className="about-intro">Tailored Tech Solutions to Power Your Growth</p>

      <div className="services-grid">
        {services.map((s, i) => (
          <div key={i} className="service-card float-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
