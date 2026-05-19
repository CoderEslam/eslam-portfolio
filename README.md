# Eslam Ghazy — Portfolio v2.0

Dark, animated React portfolio with rich interactive effects.

## ✨ New Animations & Interactions

| Feature | Description |
|---|---|
| **Particle canvas** | 60 floating nodes with connecting lines |
| **Mouse glow** | Radial glow follows cursor |
| **Custom cursor** | Ring cursor that expands over links |
| **Scroll progress** | Gradient progress bar at top |
| **Grid background** | Subtle animated grid |
| **Glow orbs** | Floating ambient color orbs |
| **Neon flicker** | Hero outline text flickers like neon |
| **Card spotlight** | Mouse-position glow inside project cards |
| **Skill underline** | Color underline sweeps on hover |
| **Timeline dots** | Glow + scale on hover |
| **Back-to-top** | Appears after 30% scroll |
| **Copy email** | One-click email copy in contact |
| **Nav active line** | Underline tracks active section |
| **Scroll-reveal** | Every section fades + slides in |
| **Scanline** | Subtle CRT scanline sweep |
| **Noise overlay** | Film-grain texture |

## Getting Started

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx                     # Root + scroll logic + progress bar
├── App.css                     # All styles + animations (keyframes)
├── data.js                     # CV content
├── hooks.js                    # useInView, useMouse, AnimSection
└── components/
    ├── Background.jsx          # Canvas, orbs, mouse glow, cursor, scanline
    ├── Navbar.jsx
    ├── SideBars.jsx
    ├── HeroSection.jsx
    ├── ExperienceSection.jsx
    ├── ProjectsSection.jsx     # Spotlight cards + filter
    ├── SkillsSection.jsx
    ├── EducationSection.jsx
    └── ContactSection.jsx      # Copy-email action
```

## Deploy

```bash
npx vercel
```
