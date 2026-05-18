import React, { useState } from "react";
import { AnimSection } from "../hooks";
import SectionHeader from "./SectionHeader";
import Tag from "./Tag";
import { PROJECTS } from "../data";

const filters = ["All", "Android", "iOS", "KMP", "Backend"];
const tagMap = {
  Android: ["Kotlin", "Java", "Android", "Jetpack Compose", "XML"],
  iOS: ["SwiftUI", "iOS"],
  KMP: ["KMP"],
  Backend: ["Spring Boot", "Ktor", "PostgreSQL", "MySQL", "WebSockets"],
};

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          (tagMap[filter] || []).some((t) => p.tags.some((pt) => pt.includes(t)))
        );

  return (
    <section id="projects" style={{ padding: "100px clamp(24px, 8vw, 120px)" }}>
      <SectionHeader num="03" title="Projects" />

      <AnimSection>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 36 }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "6px 18px",
                borderRadius: 20,
                border: `1px solid ${filter === f ? "#00D4AA" : "#ffffff15"}`,
                background: filter === f ? "#00D4AA15" : "transparent",
                color: filter === f ? "#00D4AA" : "#6B6B7A",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </AnimSection>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 18,
        }}
      >
        {filtered.map((p, i) => (
          <AnimSection key={p.name} delay={i * 50}>
            <div
              style={{
                background: p.highlight ? `${p.color}08` : "#111118",
                border: `1px solid ${p.highlight ? p.color + "40" : p.color + "22"}`,
                borderRadius: 12,
                padding: "22px",
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.25s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${p.color}65`;
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = p.highlight
                  ? `${p.color}40`
                  : `${p.color}22`;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {p.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    background: `${p.color}20`,
                    color: p.color,
                    border: `1px solid ${p.color}40`,
                    borderRadius: 4,
                    fontSize: 10,
                    padding: "2px 8px",
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: 1,
                  }}
                >
                  FEATURED
                </div>
              )}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 26, lineHeight: 1 }}>{p.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: "#F0EEE8",
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#5A5A6A",
                      fontFamily: "'JetBrains Mono', monospace",
                      marginTop: 2,
                    }}
                  >
                    {p.platform} · {p.type}
                  </div>
                </div>
              </div>
              <p
                style={{
                  color: "#8B8B99",
                  fontSize: 13,
                  lineHeight: 1.65,
                  flex: 1,
                  marginBottom: 14,
                }}
              >
                {p.desc}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 5,
                  marginBottom: p.links ? 12 : 0,
                }}
              >
                {p.tags.map((t) => (
                  <Tag key={t} text={t} color={p.color} />
                ))}
              </div>
              {p.links && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 11,
                        color: p.color,
                        textDecoration: "none",
                        fontFamily: "'JetBrains Mono', monospace",
                        border: `1px solid ${p.color}35`,
                        padding: "3px 10px",
                        borderRadius: 5,
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = `${p.color}18`)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "transparent")
                      }
                    >
                      ↗ {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </AnimSection>
        ))}
      </div>
    </section>
  );
}
