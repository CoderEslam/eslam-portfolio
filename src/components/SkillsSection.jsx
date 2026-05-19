import React, { useState } from "react";
import { AnimSection } from "../hooks";
import { SKILLS } from "../data";

const COLORS = {
  Android: "#00FFC8",
  Architecture: "#A78BFA",
  Networking: "#38BDF8",
  Backend: "#FBBF24",
  Integrations: "#F472B6",
  Tools: "#F87171",
};

function SectionHeader({ num, title }) {
  return (
    <div className="section-header">
      <span className="section-num">{num}.</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  );
}

export default function SkillsSection() {
  const [active, setActive] = useState("Android");
  const color = COLORS[active];

  return (
    <section id="skills" className="section">
      <AnimSection><SectionHeader num="04" title="Skills" /></AnimSection>
      <AnimSection delay={80}>
        <div className="skill-tabs">
          {Object.keys(SKILLS).map((cat) => (
            <button
              key={cat}
              className={`skill-tab${active === cat ? " active" : ""}`}
              style={active === cat ? { background: COLORS[cat], color: "#060610" } : {}}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="skill-grid">
          {SKILLS[active].map((s, i) => (
            <div
              key={s}
              className="skill-pill"
              style={{
                animationDelay: `${i * 30}ms`,
                "--pill-color": color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color;
                e.currentTarget.style.color = color;
                e.currentTarget.style.boxShadow = `0 0 12px ${color}22`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span
                style={{
                  position: "absolute", bottom: 0, left: 0, height: 2,
                  width: 0, background: color, transition: "width 0.3s",
                }}
                ref={(el) => {
                  if (el) {
                    el.parentElement.addEventListener("mouseenter", () => (el.style.width = "100%"));
                    el.parentElement.addEventListener("mouseleave", () => (el.style.width = "0"));
                  }
                }}
              />
              {s}
            </div>
          ))}
        </div>
      </AnimSection>
    </section>
  );
}
