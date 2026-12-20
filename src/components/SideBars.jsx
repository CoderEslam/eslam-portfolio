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
        <a href="https://github.com/CoderEslam" target="_blank" rel="noopener noreferrer" className="sidebar-link">
          GitHub
        </a>
        <a href="#projects" className="sidebar-link">Projects</a>
        <div className="sidebar-line" />
      </div>
    </>
  );
}
