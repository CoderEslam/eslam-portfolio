import React from "react";

export default function SideBars() {
  return (
    <>
      <div className="sidebar left">
        <a href="mailto:eslamghazy600@gmail.com" className="sidebar-link sidebar-email">
          eslamghazy600@gmail.com
        </a>
        <div className="sidebar-line" />
      </div>
      <div className="sidebar right">
        {[
          { label: "GitHub", href: "https://github.com/CoderEslam" },
          { label: "Portfolio", href: "https://portfolio-eslam.vercel.app" },
        ].map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="sidebar-link">
            {s.label}
          </a>
        ))}
        <div className="sidebar-line" />
      </div>
    </>
  );
}
