import React, { useEffect } from "react";
import "./App.css";
import "aos/dist/aos.css"; // ✅ Import AOS styles
import AOS from "aos";     // ✅ Import AOS
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Expertise from "./components/Expertise";
import WhyChoose from "./components/WhyChoose";
import Culture from "./components/Culture";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import Technologies from "./components/Technologies";
import Footer from "./components/Footer";

function App() {
  // Initialize AOS once when app mounts
  useEffect(() => {
    AOS.init({
      duration: 1000,  // Animation duration (ms)
      easing: "ease-in-out", // Smooth animation style
      once: true,      // Animate only once per scroll
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero data-aos="fade-up" />
      <Stats data-aos="fade-up" />
      <About data-aos="fade-up" />
      <Expertise data-aos="fade-up" />
      <WhyChoose data-aos="fade-up" />
      <Culture data-aos="fade-up" />
      <Services data-aos="fade-up" />
      <Process data-aos="fade-up" />
      <Projects data-aos="fade-up" />
      <OpenSource data-aos="fade-up" />
      <Technologies data-aos="fade-up" />
      <Footer data-aos="fade-up" />
    </>
  );
}

export default App;
