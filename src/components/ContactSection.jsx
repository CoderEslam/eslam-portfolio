import React, { useState } from "react";
import { AnimSection } from "../hooks";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("eslamghazy600@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section contact-section">
      <AnimSection>
        <div className="contact-eyebrow">06. WHAT'S NEXT?</div>
        <h2 className="contact-title">Let's Build Something Great</h2>
        <p className="contact-desc">
          Open to senior roles, freelance projects, and exciting collaborations.
          Alexandria, Egypt — Remote Friendly.
        </p>
        <div className="contact-btns">
          <button onClick={copyEmail} className="btn btn-primary">
            {copied ? "✓ Copied!" : "Copy Email"}
          </button>
          <a href="mailto:eslamghazy600@gmail.com" className="btn btn-outline">Say Hello</a>
          <a
            href="https://github.com/CoderEslam"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            GitHub
          </a>
          <a
            href="https://portfolio-eslam.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Portfolio ↗
          </a>
        </div>
        <div className="contact-info">
          <span>+20 1120018774</span>
          <span className="sep">·</span>
          <span>eslamghazy600@gmail.com</span>
          <span className="sep">·</span>
          <span>Alexandria, Egypt</span>
        </div>
      </AnimSection>
    </section>
  );
}
