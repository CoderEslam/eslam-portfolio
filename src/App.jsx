import React, { useState, useEffect } from "react";
import { NAV_LINKS } from "./data";
import Navbar from "./components/Navbar";
import SideBars from "./components/SideBars";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import "./App.css";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map((n) =>
        document.getElementById(n.toLowerCase())
      ).filter(Boolean);
      for (let i = sections.length - 1; i >= 0; i--) {
        if (window.scrollY >= sections[i].offsetTop - 120) {
          setActiveNav(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Navbar scrolled={scrolled} activeNav={activeNav} />
      <SideBars />
      <main style={{ maxWidth: 1100, margin: "0 auto" }}>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <footer
        style={{
          textAlign: "center",
          padding: "28px 24px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: "#2A2A36",
        }}
      >
        Designed & built by Eslam Alaa Eldin Ghazy · Alexandria, Egypt
      </footer>
    </>
  );
}
