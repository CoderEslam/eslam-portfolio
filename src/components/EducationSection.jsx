import React from "react";
import { AnimSection } from "../hooks";
import SectionHeader from "./SectionHeader";

const items = [
  {
    icon: "🎓",
    title: "Bachelor of Computer Science",
    sub: "Alexandria University · Faculty of Science",
    meta: "2017 – 2023",
    detail: "Major: Computer Science · Minor: Statistics",
    color: "#00D4AA",
  },
  {
    icon: "🌐",
    title: "Languages",
    sub: "Arabic · English · Spanish",
    meta: "Trilingual",
    detail: "Native + Professional proficiency",
    color: "#7C6FFF",
  },
  {
    icon: "📜",
    title: "Certifications",
    sub: "Udacity · Rwaq.org",
    meta: "3 Tracks Completed",
    detail: "Java Programming · Android Developer · Full Stack",
    color: "#F5A623",
  },
];

export default function EducationSection() {
  return (
    <section id="education" style={{ padding: "100px clamp(24px, 8vw, 120px)" }}>
      <SectionHeader num="05" title="Education & More" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 18,
        }}
      >
        {items.map((c, i) => (
          <AnimSection key={i} delay={i * 80}>
            <div
              style={{
                background: "#111118",
                border: `1px solid ${c.color}22`,
                borderRadius: 12,
                padding: "24px",
                transition: "border-color 0.25s",
                height: "100%",
                boxSizing: "border-box",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${c.color}60`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${c.color}22`)}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  color: "#F0EEE8",
                  marginBottom: 4,
                }}
              >
                {c.title}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: c.color,
                  marginBottom: 6,
                }}
              >
                {c.sub}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#5A5A6A",
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: 8,
                }}
              >
                {c.meta}
              </div>
              <div style={{ fontSize: 13, color: "#8B8B99" }}>{c.detail}</div>
            </div>
          </AnimSection>
        ))}
      </div>
    </section>
  );
}
