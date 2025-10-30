import React from "react";
import "./Expertise.css";

function Expertise() {
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design Excellence",
      desc: "Crafting intuitive, user-centric designs that guarantee exceptional user satisfaction and engagement. We believe great design is invisible—it just works.",
    },
    {
      icon: "💻",
      title: "Custom Software Development",
      desc: "Building robust, scalable enterprise solutions tailored to your unique business requirements. From concept to deployment, we deliver excellence at every stage.",
    },
    {
      icon: "🌐",
      title: "Web Application Development",
      desc: "Creating responsive, high-performance web applications using the latest frameworks and technologies. Your digital presence, perfected.",
    },
    {
      icon: "📱",
      title: "Mobile App Development",
      desc: "Developing native and cross-platform mobile applications that users love. iOS, Android, or hybrid—we've got you covered.",
    },
    {
      icon: "🔧",
      title: "Full-Stack Development",
      desc: "End-to-end development expertise covering frontend elegance, backend power, database optimization, and cloud infrastructure.",
    },
    {
      icon: "🚀",
      title: "Digital Transformation Consulting",
      desc: "Strategic guidance to help businesses navigate their digital journey, from legacy system modernization to cloud migration.",
    },
  ];

  return (
    <section id="services" className="expertise-section fade-up">
      <h2 className="section-title">💼 What We Do</h2>
      <p className="about-intro">Our Core Expertise</p>

      <div className="expertise-grid">
        {services.map((s, i) => (
          <div key={i} className="expertise-card float-card">
            <div className="icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Expertise;
