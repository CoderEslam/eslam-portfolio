import React from "react";
import { AnimSection } from "../hooks";
import SectionHeader from "./SectionHeader";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ padding: "100px clamp(24px, 8vw, 120px)", textAlign: "center" }}
    >
      <AnimSection>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "#00D4AA",
            fontSize: 12,
            marginBottom: 14,
            letterSpacing: 2,
          }}
        >
          06. WHAT'S NEXT?
        </div>
        <h2
          style={{
            fontSize: "clamp(26px, 5vw, 50px)",
            fontWeight: 700,
            color: "#F0EEE8",
            fontFamily: "'Space Grotesk', sans-serif",
            marginBottom: 18,
          }}
        >
          Let's Build Something Great
        </h2>
        <p
          style={{
            color: "#6B6B7A",
            fontSize: 16,
            maxWidth: 440,
            margin: "0 auto 40px",
            lineHeight: 1.75,
          }}
        >
          Open to senior roles, freelance projects, and exciting collaborations. Alexandria,
          Egypt — Remote Friendly.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
            marginBottom: 56,
          }}
        >
          <a
            href="mailto:eslamghazy600@gmail.com"
            style={{
              padding: "13px 30px",
              background: "#00D4AA",
              borderRadius: 8,
              color: "#0A0A0F",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            Say Hello
          </a>
          <a
            href="https://github.com/CoderEslam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "13px 30px",
              border: "1.5px solid #ffffff18",
              borderRadius: 8,
              color: "#F0EEE8",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            GitHub
          </a>
          <a
            href="https://portfolio-eslam.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "13px 30px",
              border: "1.5px solid #ffffff18",
              borderRadius: 8,
              color: "#F0EEE8",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            Portfolio
          </a>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
            color: "#4A4A56",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
          }}
        >
          <span>+20 1120018774</span>
          <span style={{ color: "#2A2A36" }}>·</span>
          <span>eslamghazy600@gmail.com</span>
          <span style={{ color: "#2A2A36" }}>·</span>
          <span>Alexandria, Egypt</span>
        </div>
      </AnimSection>
    </section>
  );
}
