# Modern Portfolio Archive (v4)

Archive of my modern multi-identity personal portfolio website, featuring a **Developer ("God Mode")** persona and an **Artist / Music Producer** persona.

> [!NOTE]
> This repository is maintained as a historical project archive of the v4 modern portfolio codebase (`dev-ani-upgrade` commit era). My active primary portfolio can be found at [kuberbassi.com](https://kuberbassi.com) / [github.com/kuberbassi/kuberbassi-portfolio](https://github.com/kuberbassi/kuberbassi-portfolio).

---

## ⚡ Overview & Dual Identity

A high-performance single-page web application built with **Vite**, **React 19**, **GSAP**, and **Framer Motion**. It presents a dual-persona interface:

1. **Developer Mode ("God Mode")**: Cyber HUD display, live system telemetry, interactive particle physics engine, and dynamic GitHub API project integration.
2. **Music & Sound Catalogue**: 3D interactive hero, interactive horizontal album showcase, portal-based video modal, and animated streaming stats.

---

## 🛠️ Tech Stack & CI/CD

- **Framework & Core**: React 19, Vite, JavaScript (ES6+ / JSX), React Router v7
- **Motion & VFX**: GSAP (GreenSock) + `ScrollTrigger`, Framer Motion
- **Styling**: Modular & Vanilla CSS (V4 cyber design system)
- **Deployment & CI/CD**: GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

---

## 📁 Project Structure

```text
modern-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions automated deployment
├── public/                     # Static assets (3D models, album art, songs metadata)
├── src/
│   ├── components/             # Reusable UI sections, HUD system, modals, & particles
│   ├── data/                   # Projects and track data
│   ├── hooks/                  # Custom React hooks (YouTube API, telemetry)
│   ├── pages/                  # DevPortfolio, MusicPortfolio, Landing pages
│   ├── styles/                 # V4 Cyber CSS design system & modules
│   ├── App.jsx                 # Master router setup
│   └── main.jsx                # Entry point
├── index.html                  # HTML template
├── package.json                # Project dependencies
└── vite.config.js              # Vite configuration
```

---

## 🚀 Local Development

Requires **Node.js 18+**.

```bash
git clone https://github.com/kuberbassi/modern-portfolio.git
cd modern-portfolio
cp .env.example .env   # optional, for YouTube API key

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📅 Context & Archive Info

- **Version**: V4 Modern Portfolio Snapshot (`dev-ani-upgrade`)
- **Status**: Archived Showcase Repository
- **Main Website**: [kuberbassi.com](https://kuberbassi.com)
