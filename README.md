# Tesla 2026 — Landing Page

A modern, sleek concept landing page for a fictional Tesla 2026 reveal. Built with **Vite + React + Tailwind CSS**.

> Unaffiliated concept/demo. Not an official Tesla product.

## Features

- **Hero** with an all-SVG futuristic EV graphic, animated grid, ambient red glow, and a live **"Coming 2026" countdown**
- **Innovations** — four feature cards (Plaid+ powertrain, Full Self-Driving, 600+ mi range, adaptive suspension)
- **Specs** — performance stat preview (0–60, range, top speed, power)
- **Email signup** with client-side validation
- **Footer** with Tesla-style link columns and social icons
- Tesla design language: dark theme, `#e82127` red accent, minimal/futuristic, smooth scroll-reveal animations
- Fully responsive (mobile menu included) + SEO/OpenGraph/Twitter meta tags

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
index.html              # meta tags, fonts, title
src/
  main.jsx              # React entry
  App.jsx               # page composition
  index.css            # Tailwind + base styles, scroll-reveal utility
  hooks/useReveal.js   # IntersectionObserver fade-up on scroll
  components/
    Navbar.jsx
    Hero.jsx
    CarGraphic.jsx     # pure-SVG car
    Countdown.jsx
    Features.jsx
    Specs.jsx
    Signup.jsx
    Footer.jsx
    TeslaWordmark.jsx  # inline SVG wordmark
```

Tailwind theme tokens (`tesla-red`, `tesla-black`, custom animations) live in `tailwind.config.js`.
