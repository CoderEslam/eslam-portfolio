import React from "react";
import { AnimSection } from "../hooks";

export default function SectionHeader({ num, title }) {
  return (
    <AnimSection>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 52 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D4AA", fontSize: 13 }}>
          {num}.
        </span>
        <h2
          style={{
            fontSize: "clamp(22px, 3.5vw, 34px)",
            fontWeight: 700,
            color: "#F0EEE8",
            fontFamily: "'Space Grotesk', sans-serif",
            margin: 0,
          }}
        >
          {title}
        </h2>
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to right, #ffffff12, transparent)",
            marginLeft: 6,
          }}
        />
      </div>
    </AnimSection>
  );
}
