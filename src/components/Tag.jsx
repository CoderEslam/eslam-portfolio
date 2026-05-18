import React from "react";

export default function Tag({ text, color }) {
  return (
    <span
      style={{
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}35`,
        borderRadius: 5,
        fontSize: 11,
        padding: "2px 8px",
        fontFamily: "'JetBrains Mono', monospace",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
}
