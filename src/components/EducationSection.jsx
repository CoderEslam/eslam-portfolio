import React from "react";
import { AnimSection } from "../hooks";

const ITEMS = [
  { icon: "🎓", title: "Bachelor of Computer Science", sub: "Alexandria University · Faculty of Science", meta: "2017 – 2023", detail: "Major: Computer Science · Minor: Statistics", color: "#00FFC8" },
  { icon: "🌐", title: "Languages", sub: "Arabic · English · Spanish", meta: "Trilingual", detail: "Native + Professional proficiency", color: "#A78BFA" },
  { icon: "📜", title: "Certifications", sub: "Udacity · Rwaq.org", meta: "3 Tracks Completed", detail: "Java Programming · Android Developer · Full Stack", color: "#FBBF24" },
];

function SectionHeader({ num, title }) {
  return (
    <div className="section-header">
      <span className="section-num">{num}.</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  );
}

export default function EducationSection() {
  return (
    <section id="education" className="section">
      <AnimSection><SectionHeader num="05" title="Education & More" /></AnimSection>
      <div className="edu-grid">
        {ITEMS.map((c, i) => (
          <AnimSection key={i} delay={i * 100}>
            <div
              className="edu-card"
              style={{ borderColor: `${c.color}20` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${c.color}50`;
                e.currentTarget.style.boxShadow = `0 0 30px ${c.color}08`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${c.color}20`;
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="edu-icon">{c.icon}</div>
              <div className="edu-title">{c.title}</div>
              <div className="edu-sub" style={{ color: c.color }}>{c.sub}</div>
              <div className="edu-meta">{c.meta}</div>
              <div className="edu-detail">{c.detail}</div>
            </div>
          </AnimSection>
        ))}
      </div>
    </section>
  );
}
