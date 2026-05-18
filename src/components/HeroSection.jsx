import React, { useState, useEffect } from "react";
import { AnimSection } from "../hooks";
import { STATS } from "../data";

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const full = "Senior Android Developer";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 clamp(24px, 8vw, 120px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 55% at 75% 35%, #00D4AA07 0%, transparent 60%), radial-gradient(ellipse 45% 40% at 15% 75%, #7C6FFF07 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      {/* Floating code */}
      <div
        style={{
          position: "absolute",
          top: 100,
          right: "clamp(24px, 8vw, 100px)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          color: "#00D4AA1A",
          lineHeight: 2.2,
          userSelect: "none",
          textAlign: "right",
        }}
      >
        {[
          "class EslamGhazy : Developer {",
          '  val exp = "7+ years"',
          "  val stack = listOf(",
          '    "Android", "KMP", "Backend"',
          "  )",
          "  fun build() = ship()",
          "}",
        ].map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>

      <AnimSection delay={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#00D4AA",
              boxShadow: "0 0 10px #00D4AA",
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#00D4AA",
              fontSize: 13,
              letterSpacing: 2,
            }}
          >
            ESLAM ALAA ELDIN GHAZY
          </span>
        </div>
      </AnimSection>

      <AnimSection delay={100}>
        <h1
          style={{
            fontSize: "clamp(36px, 6.5vw, 76px)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            margin: "0 0 6px",
            lineHeight: 1.1,
            color: "#F0EEE8",
          }}
        >
          Engineering apps
          <br />
          <span style={{ WebkitTextStroke: "1.5px #00D4AA", color: "transparent" }}>
            built to last.
          </span>
        </h1>
      </AnimSection>

      <AnimSection delay={180}>
        <div
          style={{
            fontSize: "clamp(15px, 2vw, 20px)",
            color: "#6B6B7A",
            fontFamily: "'JetBrains Mono', monospace",
            margin: "14px 0 28px",
            minHeight: 28,
          }}
        >
          <span style={{ color: "#8B8B99" }}>{typed}</span>
          <span style={{ animation: "blink 1s step-end infinite", color: "#00D4AA" }}>|</span>
        </div>
      </AnimSection>

      <AnimSection delay={260}>
        <p
          style={{
            fontSize: 16,
            color: "#BBBBC8",
            maxWidth: 540,
            lineHeight: 1.8,
            marginBottom: 36,
          }}
        >
          7+ years building production-ready Android apps for{" "}
          <strong style={{ color: "#F0EEE8" }}>
            e-commerce, government platforms, and real-time systems
          </strong>{" "}
          deployed across Europe and MENA. Specialized in{" "}
          <strong style={{ color: "#00D4AA" }}>Kotlin</strong>,{" "}
          <strong style={{ color: "#00D4AA" }}>KMP</strong>, and{" "}
          <strong style={{ color: "#00D4AA" }}>Clean Architecture</strong>.
        </p>
      </AnimSection>

      <AnimSection delay={340}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 60 }}>
          <a
            href="#projects"
            style={{
              padding: "12px 28px",
              borderRadius: 8,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
              background: "#00D4AA",
              color: "#0A0A0F",
            }}
          >
            View Projects
          </a>
          <a
            href="mailto:eslamghazy600@gmail.com"
            style={{
              padding: "12px 28px",
              borderRadius: 8,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              border: "1.5px solid #00D4AA",
              color: "#00D4AA",
            }}
          >
            Contact Me
          </a>
          <a
            href="https://portfolio-eslam.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 28px",
              borderRadius: 8,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              border: "1.5px solid #ffffff18",
              color: "#8B8B99",
            }}
          >
            Portfolio ↗
          </a>
        </div>
      </AnimSection>

      <AnimSection delay={420}>
        <div style={{ display: "flex", gap: 0, flexWrap: "wrap" }}>
          {STATS.map((s, i) => (
            <div
              key={i}
              style={{
                paddingRight: 36,
                borderRight: i < STATS.length - 1 ? "1px solid #ffffff10" : "none",
                marginRight: i < STATS.length - 1 ? 36 : 0,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(22px, 3vw, 30px)",
                  fontWeight: 700,
                  color: "#00D4AA",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1,
                }}
              >
                {s.n}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#5A5A6A",
                  letterSpacing: 1,
                  marginTop: 4,
                  textTransform: "uppercase",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </AnimSection>
    </section>
  );
}
