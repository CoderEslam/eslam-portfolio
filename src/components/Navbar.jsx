import React from "react";
import { NAV_LINKS } from "../data";

export default function Navbar({ scrolled, activeNav }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "14px clamp(24px, 8vw, 120px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: scrolled ? "#0A0A0FE8" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #ffffff08" : "none",
        transition: "all 0.3s",
      }}
    >
      <a
        href="#about"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 600,
          color: "#00D4AA",
          fontSize: 15,
          textDecoration: "none",
        }}
      >
        EG<span style={{ color: "#ffffff30" }}>/</span>
      </a>
      <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
        {NAV_LINKS.map((n, i) => (
          <a
            key={n}
            href={`#${n.toLowerCase()}`}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: activeNav === n ? "#00D4AA" : "#6B6B7A",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#00D4AA")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = activeNav === n ? "#00D4AA" : "#6B6B7A")
            }
          >
            <span style={{ color: "#00D4AA50", marginRight: 3 }}>0{i + 1}.</span>
            {n}
          </a>
        ))}
      </div>
    </nav>
  );
}
