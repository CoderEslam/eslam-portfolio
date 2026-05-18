import React from "react";
import { AnimSection } from "../hooks";
import SectionHeader from "./SectionHeader";
import { EXPERIENCE } from "../data";

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: "100px clamp(24px, 8vw, 120px)" }}>
      <SectionHeader num="02" title="Experience" />
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 6,
            top: 8,
            bottom: 0,
            width: 1,
            background:
              "linear-gradient(to bottom, #00D4AA90, #7C6FFF60, #F5A62360, transparent)",
          }}
        />
        {EXPERIENCE.map((exp, i) => (
          <AnimSection key={i} delay={i * 80}>
            <div style={{ paddingLeft: 38, marginBottom: 52, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 7,
                  width: 13,
                  height: 13,
                  borderRadius: "50%",
                  background: exp.color,
                  boxShadow: `0 0 14px ${exp.color}70`,
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "6px 12px",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#F0EEE8",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {exp.role}
                </span>
                <span
                  style={{
                    color: exp.color,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 14,
                  }}
                >
                  @ {exp.company}
                </span>
                {exp.badge && (
                  <span
                    style={{
                      background: `${exp.color}20`,
                      color: exp.color,
                      border: `1px solid ${exp.color}40`,
                      borderRadius: 4,
                      fontSize: 10,
                      padding: "2px 8px",
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: 1,
                    }}
                  >
                    ● {exp.badge}
                  </span>
                )}
                <span
                  style={{
                    color: "#5A5A6A",
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    marginLeft: "auto",
                  }}
                >
                  {exp.period} · {exp.type}
                </span>
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {exp.points.map((p, j) => (
                  <li
                    key={j}
                    style={{
                      color: "#BBBBC8",
                      fontSize: 14,
                      lineHeight: 1.75,
                      marginBottom: 5,
                      position: "relative",
                      paddingLeft: 16,
                    }}
                  >
                    <span
                      style={{ position: "absolute", left: 0, color: exp.color, fontSize: 12 }}
                    >
                      ▸
                    </span>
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
