# Eslam Alaa Eldin Ghazy — Portfolio

A dark, terminal-aesthetic React portfolio website built from Eslam's CV.

## Tech Stack
- React 18
- Create React App
- Google Fonts: Space Grotesk + JetBrains Mono

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Run locally

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Root component + scroll logic
├── App.css              # Global styles + font import
├── data.js              # All CV data (skills, experience, projects)
├── hooks.js             # useInView + AnimSection
└── components/
    ├── Navbar.jsx
    ├── SideBars.jsx
    ├── HeroSection.jsx
    ├── ExperienceSection.jsx
    ├── ProjectsSection.jsx
    ├── SkillsSection.jsx
    ├── EducationSection.jsx
    ├── ContactSection.jsx
    ├── SectionHeader.jsx
    └── Tag.jsx
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```
