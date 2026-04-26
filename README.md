# Amrit Kumar | Developer Portfolio — React + Vite + Tailwind CSS

A pixel-perfect conversion of the original single-file HTML portfolio into a modular **React + Vite + Tailwind CSS** project.

## Project Structure

```
vivek-portfolio/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Root component — orchestrates all sections
    ├── index.css           # Tailwind directives + global CSS / custom classes
    ├── data.js             # All static data (SKILLS, EXPERIENCE, TECH, PROJECTS, TESTIMONIALS)
    └── components/
        ├── IntroOverlay.jsx     # Animated intro (phases 0-7) + logo fly-to-nav
        ├── Navbar.jsx           # Fixed navbar with scroll-aware glass effect
        ├── HeroSection.jsx      # Hero with wave canvas + code card
        ├── WaveCanvas.jsx       # Canvas wave animation
        ├── AboutSection.jsx     # Skills grid
        ├── ExperienceSection.jsx# Timeline layout
        ├── TechStackSection.jsx # Hexagon tech badges
        ├── Hex.jsx              # Individual hexagon badge
        ├── ProjectsSection.jsx  # Project cards grid
        ├── TestimonialsSection.jsx
        ├── ContactSection.jsx   # Contact form + 3D planet
        ├── Planet3D.jsx         # Three.js rotating planet
        └── Footer.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

- **React 18** — component-based UI
- **Vite 5** — lightning-fast dev server & bundler
- **Tailwind CSS 3** — utility-first styling
- **Three.js** — 3D planet in the Contact section
- **Custom CSS** (in `index.css`) — intro animations, card hover effects, nav underline transitions

## Key Design Decisions

- **`index.css`** handles all non-trivial animations (`ballBounce`, `dividerMorph`, `float`, `gradShift`, `pulse2`, `fadeInDown`) via `@keyframes` — these can't be expressed cleanly with Tailwind utilities alone.
- **Tailwind** handles all layout, spacing, typography, and colour utilities throughout the components.
- **`data.js`** centralises all copy — update skills, projects, testimonials in one place.
- **`IntersectionObserver`** in `App.jsx` drives the scroll-reveal animations across all sections.
