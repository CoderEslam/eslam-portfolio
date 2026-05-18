import React from "react";

export default function SideBars() {
  return (
    <>
      {/* Left email */}
      <div
        style={{
          position: "fixed",
          left: 28,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          zIndex: 50,
        }}
      >
        <a
          href="mailto:eslamghazy600@gmail.com"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: "#4A4A56",
            textDecoration: "none",
            writingMode: "vertical-rl",
            letterSpacing: 2,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#00D4AA")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A56")}
        >
          eslamghazy600@gmail.com
        </a>
        <div
          style={{
            width: 1,
            height: 80,
            background: "linear-gradient(to bottom, #4A4A56, transparent)",
          }}
        />
      </div>

      {/* Right social */}
      <div
        style={{
          position: "fixed",
          right: 28,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          zIndex: 50,
        }}
      >
        {[
          { label: "GitHub", href: "https://github.com/CoderEslam" },
          { label: "Portfolio", href: "https://portfolio-eslam.vercel.app" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: "#4A4A56",
              textDecoration: "none",
              letterSpacing: 1,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#00D4AA")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A56")}
          >
            {s.label}
          </a>
        ))}
        <div
          style={{
            width: 1,
            height: 80,
            background: "linear-gradient(to bottom, #4A4A56, transparent)",
          }}
        />
      </div>
    </>
  );
}
