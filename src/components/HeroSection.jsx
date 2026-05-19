import React, { useState, useEffect, useRef } from "react";
import { AnimSection } from "../hooks";
import { STATS } from "../data";

function CounterNum({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef();
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const num = parseFloat(target);
        const steps = 40;
        let step = 0;
        const timer = setInterval(() => {
          step++;
          setVal(Math.round((num * step) / steps * 10) / 10);
          if (step >= steps) clearInterval(timer);
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{val}{suffix}</span>;
}

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const full = "Senior Android Developer";

  useEffect(() => {
    let i = 0;
    const delay = setTimeout(() => {
      const t = setInterval(() => {
        i++;
        setTyped(full.slice(0, i));
        if (i >= full.length) clearInterval(t);
      }, 55);
      return () => clearInterval(t);
    }, 600);
    return () => clearTimeout(delay);
  }, []);

  return (
    <section id="about" className="hero">
      {/* Floating code */}
      <div className="code-float">
        {[
          [<><span className="kw">class</span> <span className="fn">EslamGhazy</span> : Developer {"{"}</>],
          [<><span className="kw">  val</span> exp = <span className="str">"7+ years"</span></>],
          [<><span className="kw">  val</span> stack = listOf(</>],
          [<><span className="str">    "Android"</span>, <span className="str">"KMP"</span></>],
          [<><span className="str">    "Backend"</span></>],
          [<>  )</>],
          [<><span className="kw">  fun</span> <span className="fn">build</span>() = ship()</>],
          [<>{"}"}</>],
          [<><span className="cm">// currently @ Three Pillars</span></>],
        ].map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>

      <AnimSection delay={0}>
        <div className="hero-badge">
          <div className="hero-badge-dot" />
          <span style={{ fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--teal)", letterSpacing: 2 }}>
            ESLAM ALAA ELDIN GHAZY
          </span>
        </div>
      </AnimSection>

      <AnimSection delay={120}>
        <h1 className="hero-title">
          Engineering apps<br />
          <span className="outline">built to last.</span>
        </h1>
      </AnimSection>

      <AnimSection delay={240}>
        <div className="hero-subtitle">
          {typed}<span className="hero-cursor">|</span>
        </div>
      </AnimSection>

      <AnimSection delay={360}>
        <p className="hero-desc">
          7+ years building production-ready Android apps for{" "}
          <strong>e-commerce, government platforms, and real-time systems</strong>{" "}
          deployed across Europe & MENA. Specialized in{" "}
          <span className="accent">Kotlin</span>,{" "}
          <span className="accent">KMP</span>, and{" "}
          <span className="accent">Clean Architecture</span>.
        </p>
      </AnimSection>

      <AnimSection delay={480}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 60 }}>
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="mailto:eslamghazy600@gmail.com" className="btn btn-outline">Contact Me</a>
          <a href="https://portfolio-eslam.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Portfolio ↗
          </a>
        </div>
      </AnimSection>

      <AnimSection delay={600}>
        <div className="stats">
          {STATS.map((s, i) => (
            <div key={i} className="stat">
              <div className="stat-num">{s.n}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </AnimSection>
    </section>
  );
}
