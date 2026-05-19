import React from "react";
import { AnimSection } from "../hooks";
import { EXPERIENCE } from "../data";

function SectionHeader({ num, title }) {
  return (
    <div className="section-header">
      <span className="section-num">{num}.</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <AnimSection><SectionHeader num="02" title="Experience" /></AnimSection>
      <div className="timeline">
        <div className="timeline-line" />
        {EXPERIENCE.map((exp, i) => (
          <AnimSection key={i} delay={i * 80}>
            <div className="timeline-item">
              <div
                className="timeline-dot"
                style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}80` }}
              />
              <div className="timeline-header">
                <span className="timeline-role">{exp.role}</span>
                <span className="timeline-company" style={{ color: exp.color }}>
                  @ {exp.company}
                </span>
                {exp.badge && (
                  <span
                    className="timeline-badge"
                    style={{ color: exp.color, background: `${exp.color}18`, borderColor: `${exp.color}40` }}
                  >
                    ● {exp.badge}
                  </span>
                )}
                <span className="timeline-meta">{exp.period} · {exp.type}</span>
              </div>
              <ul className="timeline-points">
                {exp.points.map((p, j) => (
                  <li
                    key={j}
                    className="timeline-point"
                    style={{ "--dot-color": exp.color }}
                  >
                    <span style={{ position: "absolute", left: 0, color: exp.color }}>▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </AnimSection>
        ))}
      </div>
    </section>
  );
}
