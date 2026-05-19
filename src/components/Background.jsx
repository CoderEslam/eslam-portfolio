import React, { useEffect, useRef, useState } from "react";
import { useMouse } from "../hooks";

/* Animated particle canvas */
function ParticleCanvas() {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let W, H;

    const COLORS = ["#00FFC8", "#A78BFA", "#F472B6", "#FBBF24"];

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      r: Math.random() * 1.5 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.4 + 0.1,
    }));

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = (particles[i].x - particles[j].x) * W;
          const dy = (particles[i].y - particles[j].y) * H;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x * W, particles[i].y * H);
            ctx.lineTo(particles[j].x * W, particles[j].y * H);
            ctx.strokeStyle = `rgba(0,255,200,${0.04 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}
    />
  );
}

/* Glowing orbs */
function GlowOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {/* Teal orb */}
      <div style={{
        position: "absolute", top: "15%", right: "10%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,255,200,0.04) 0%, transparent 70%)",
        animation: "float 8s ease-in-out infinite",
      }} />
      {/* Violet orb */}
      <div style={{
        position: "absolute", bottom: "20%", left: "5%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)",
        animation: "float 10s ease-in-out infinite 2s",
      }} />
      {/* Amber orb */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(251,191,36,0.03) 0%, transparent 70%)",
        animation: "float 12s ease-in-out infinite 4s",
        transform: "translate(-50%,-50%)",
      }} />
      {/* Morphing blob */}
      <div style={{
        position: "absolute", top: "30%", right: "30%",
        width: 200, height: 200,
        background: "rgba(0,255,200,0.015)",
        animation: "morph 8s ease-in-out infinite, float 6s ease-in-out infinite",
      }} />
    </div>
  );
}

/* Mouse-following glow */
function MouseGlow() {
  const mouse = useMouse();
  return (
    <div
      className="mouse-glow"
      style={{ left: mouse.x, top: mouse.y }}
    />
  );
}

/* Custom cursor */
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e) => { if (e.target.closest("a,button")) setBig(true); };
    const out  = (e) => { if (e.target.closest("a,button")) setBig(false); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  const size = big ? 40 : 20;
  return (
    <div
      className="cursor-ring"
      style={{
        left: pos.x, top: pos.y,
        width: size, height: size,
        transform: `translate(-50%,-50%)`,
        opacity: big ? 0.6 : 0.4,
      }}
    />
  );
}

export default function Background() {
  return (
    <>
      <div className="grid-bg" />
      <ParticleCanvas />
      <GlowOrbs />
      <MouseGlow />
      <div className="noise-overlay" />
      <div className="scanline" />
      <CustomCursor />
    </>
  );
}
