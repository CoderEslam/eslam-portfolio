import React, { useState, useRef, useCallback } from "react";
import { AnimSection } from "../hooks";
import { PROJECTS } from "../data";

const FILTERS = ["All", "Android", "iOS", "KMP", "Backend"];
const TAG_MAP = {
  Android: ["Kotlin","Java","Jetpack Compose","XML"],
  iOS: ["SwiftUI","iOS"],
  KMP: ["KMP"],
  Backend: ["Spring Boot","Ktor","PostgreSQL","MySQL","WebSockets"],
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

function ProjectCard({ p }) {
  const cardRef = useRef();

  const onMouseMove = useCallback((e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mx", `${x}%`);
    cardRef.current.style.setProperty("--my", `${y}%`);
    cardRef.current.style.setProperty("--glow", `${p.color}12`);
  }, [p.color]);

  return (
    <div
      ref={cardRef}
      className="project-card"
      style={{ borderColor: `${p.color}20` }}
      onMouseMove={onMouseMove}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${p.color}55`; e.currentTarget.style.boxShadow = `0 20px 40px ${p.color}10`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${p.color}20`; e.currentTarget.style.boxShadow = "none"; }}
    >
      {p.highlight && (
        <div
          className="featured-badge"
          style={{ background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}40` }}
        >
          FEATURED
        </div>
      )}
      <div className="project-header">
        <span className="project-icon">{p.icon}</span>
        <div>
          <div className="project-name">{p.name}</div>
          <div className="project-meta">{p.platform} · {p.type}</div>
        </div>
      </div>
      <p className="project-desc">{p.desc}</p>
      <div className="tags">
        {p.tags.map((t) => (
          <span
            key={t}
            className="tag"
            style={{ background: `${p.color}10`, color: p.color, borderColor: `${p.color}30` }}
          >
            {t}
          </span>
        ))}
      </div>
      {p.links && (
        <div className="project-links">
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              style={{ color: p.color, borderColor: `${p.color}30` }}
              onMouseEnter={(e) => (e.currentTarget.style.background = `${p.color}15`)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              ↗ {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          (TAG_MAP[filter] || []).some((t) => p.tags.some((pt) => pt.includes(t)))
        );

  return (
    <section id="projects" className="section">
      <AnimSection><SectionHeader num="03" title="Projects" /></AnimSection>
      <AnimSection delay={80}>
        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </AnimSection>
      <div className="projects-grid">
        {filtered.map((p, i) => (
          <AnimSection key={p.name} delay={i * 60}>
            <ProjectCard p={p} />
          </AnimSection>
        ))}
      </div>
    </section>
  );
}
