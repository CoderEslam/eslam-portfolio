import React, { useState, useEffect } from "react";
import "./App.css";
import { NAV_LINKS } from "./data";
import Background     from "./components/Background";
import Navbar         from "./components/Navbar";
import SideBars       from "./components/SideBars";
import HeroSection    from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection   from "./components/ProjectsSection";
import SkillsSection     from "./components/SkillsSection";
import EducationSection  from "./components/EducationSection";
import ContactSection    from "./components/ContactSection";

export default function App() {
  const [scrolled,   setScrolled]   = useState(false);
  const [activeNav,  setActiveNav]  = useState("About");
  const [scrollPct,  setScrollPct]  = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(sy > 60);
      setScrollPct(dh > 0 ? (sy / dh) * 100 : 0);

      const sections = NAV_LINKS
        .map((n) => document.getElementById(n.toLowerCase()))
        .filter(Boolean);
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sy >= sections[i].offsetTop - 140) {
          setActiveNav(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, zIndex: 999,
        height: 2, width: `${scrollPct}%`,
        background: "linear-gradient(to right, #00FFC8, #A78BFA, #F472B6)",
        transition: "width 0.1s",
        boxShadow: "0 0 8px #00FFC860",
      }} />

      <Background />
      <Navbar scrolled={scrolled} activeNav={activeNav} />
      <SideBars />

      <main style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 10 }}>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <footer style={{
        textAlign: "center", padding: "28px 24px",
        fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--hint)",
        position: "relative", zIndex: 10,
        borderTop: "1px solid var(--border)",
      }}>
        Designed & built by Eslam Alaa Eldin Ghazy · Alexandria, Egypt
      </footer>

      {/* Back-to-top */}
      {scrollPct > 30 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed", bottom: 32, right: 32, zIndex: 100,
            width: 44, height: 44, borderRadius: "50%",
            background: "rgba(0,255,200,0.1)", border: "1px solid rgba(0,255,200,0.3)",
            color: "var(--teal)", fontSize: 18, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
            backdropFilter: "blur(8px)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,255,200,0.2)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,255,200,0.1)"; e.currentTarget.style.transform = "none"; }}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </>
  );
}
