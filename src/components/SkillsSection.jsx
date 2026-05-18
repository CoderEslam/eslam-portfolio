import React, { useState } from "react";
import { AnimSection } from "../hooks";
import SectionHeader from "./SectionHeader";
import { SKILLS } from "../data";

const colors = {
  Android: "#00D4AA",
  Architecture: "#7C6FFF",
  Networking: "#00B4D8",
  Backend: "#F5A623",
  Integrations: "#E91E8C",
  Tools: "#FF6B6B",
};

export default function SkillsSection() {
  const [active, setActive] = useState("Android");

  return (
    <section id="skills" style={{ padding: "100px clamp(24px, 8vw, 120px)" }}>
      <SectionHeader num="04" title="Skills" />
      <AnimSection>
        <div
          style={{
            display: "flex",
            gap: 4,
            flexWrap: "wrap",
            marginBottom: 30,
            background: "#111118",
            borderRadius: 10,
            padding: 4,
            width: "fit-content",
          }}
        >
          {Object.keys(SKILLS).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: "7px 16px",
                borderRadius: 7,
                border: "none",
                background: active === cat ? colors[cat] : "transparent",
                color: active === cat ? "#0A0A0F" : "#6B6B7A",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: 12,
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 8 }}>
          {SKILLS[active].map((s) => (
            <div
              key={s}
              style={{
                padding: "9px 16px",
                background: "#111118",
                border: `1px solid ${colors[active]}28`,
                borderRadius: 7,
                color: "#D0D0DC",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                transition: "all 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors[active];
                e.currentTarget.style.color = colors[active];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${colors[active]}28`;
                e.currentTarget.style.color = "#D0D0DC";
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </AnimSection>
    </section>
  );
}
