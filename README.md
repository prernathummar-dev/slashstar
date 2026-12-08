# Slash Star — Interactive 3D AI & Software Engineering Website

A modern, responsive, interactive 3D web experience built for **Slash Star** ([slashstar.co](https://slashstar.co/)), an AI-empowered software development and digital product engineering company serving US startups, SaaS innovators, and global enterprises.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Graphics:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animations & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), Lenis Smooth Scroll
- **Routing & Icons:** React Router DOM v7, Lucide React
- **Typography:** Space Grotesk (Display / Headings) & Inter (Body / Navigation)

## Key Features

- **Interactive 3D Experiences:**
  - **Hero 3D Centerpiece:** Sculpted metallic `/*` Slash Star geometric core, glowing Electric Indigo (`#5146E5`) & Cyber Cyan (`#21C6D8`) orbital energy rings, glassmorphic shards, neural network connections, data stream orbiters, and cursor-reactive lighting.
  - **3D Digital Architecture:** Interactive drag-to-orbit layered architecture visualization in the About section.
  - **CTA 3D Star:** Animated 3D star centerpiece in the call-to-action banner.
  - **Performance & Accessibility:** Lazy-loaded Three.js scenes with automatic lightweight fallbacks for mobile devices, WebGL-unavailable browsers, and `prefers-reduced-motion` preferences.
- **Complete Brand & Service Architecture:**
  - Floating glassmorphic navigation bar with smooth section scrolling & responsive mobile drawer.
  - Animated achievement counters (`8+` Years, `110+` Digital Solutions, `12+` Industries, `92%` Client Retention).
  - Interactive 3D-tilting Service cards (`Product Design`, `Mobile Development`, `Web Development`, `Backend Development`, `Blockchain Development`, `AI Development`) with detailed modal inspection and inquiry pre-selection.
  - 14-industry sector grid, 6-pillar value proposition, filterable Case Studies with dedicated `/case-studies/:slug` routes, Technology Ecosystem showcase, GSAP ScrollTrigger Development Process timeline (`01 — Discover` to `06 — Evolve`), verified review slider, and validated Project Inquiry form with US (Groton, CT) & India (Surat, GJ) office details.

## Project Structure

```text
src/
├── components/
│   ├── BrandLogo.jsx              # Preserved /* Slash Star mark & wordmark
│   ├── MagneticButton.jsx         # Cursor-reactive magnetic CTA button
│   ├── Navbar.jsx                 # Floating responsive navigation bar
│   ├── Preloader.jsx              # Animated loading screen
│   ├── TiltCard.jsx               # 3D perspective hover card wrapper
│   ├── WebGLErrorBoundary.jsx     # Graceful fallback boundary for 3D canvases
│   ├── sections/                  # All landing page sections & Footer
│   └── three/                     # Lazy-loaded React Three Fiber scenes & fallbacks
├── data/
│   └── slashStarData.js           # Centralized verified brand & portfolio data
├── hooks/
│   ├── useDeviceTier.js           # Mobile & WebGL capability detection
│   └── useReducedMotion.js        # prefers-reduced-motion hook
├── pages/
│   ├── HomePage.jsx               # Main interactive landing experience
│   └── CaseStudyDetailPage.jsx    # Dynamic case study detail route
├── App.jsx                        # Router, Lenis smooth scroll & shell layout
└── index.css                      # Tailwind v4 theme tokens & glassmorphism styles
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Brand Palette

| Role | Color | Hex |
| --- | --- | --- |
| Primary Midnight Navy | Midnight Navy | `#17243D` |
| Deep Canvas | Deep Navy | `#0B1221` |
| Primary CTA & Accent | Electric Indigo | `#5146E5` |
| 3D Lighting & Highlights | Cyber Cyan | `#21C6D8` |
| Light Section Surface | Cloud White | `#F4F6FA` |
| Secondary Copy | Steel Gray | `#91A0B8` |

## Contact & Offices

- **Official Website:** [https://slashstar.co/](https://slashstar.co/)
- **Email:** [info@slashstar.co](mailto:info@slashstar.co)
- **US Office:** 360 Route 12, Groton, CT 06340, USA
- **India Engineering Hub:** 3002, Silver Business Point, Uttran, Surat, GJ 394105, India
