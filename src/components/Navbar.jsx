import React from "react";
import { NAV_LINKS } from "../data";

export default function Navbar({ scrolled, activeNav }) {
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#about" className="nav-logo">EG<span style={{ opacity: 0.3 }}>/</span></a>
      <div className="nav-links">
        {NAV_LINKS.map((n, i) => (
          <a
            key={n}
            href={`#${n.toLowerCase()}`}
            className={`nav-link${activeNav === n ? " active" : ""}`}
          >
            <span className="num">0{i + 1}.</span>{n}
          </a>
        ))}
      </div>
    </nav>
  );
}
