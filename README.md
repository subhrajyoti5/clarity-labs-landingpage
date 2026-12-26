# Clarity Labs

<p>
  <img src="https://img.shields.io/badge/free--opensource-14367D?style=for-the-badge" alt="Free Open Source" />
  <img src="https://img.shields.io/badge/ui--ux-14367D?style=for-the-badge" alt="UI/UX" />
  <img src="https://img.shields.io/badge/design--engineering-D97706?style=for-the-badge" alt="Design Engineering" />
</p>

An open-source Next.js landing page for **Clarity Labs**, a community pathology platform connecting patients with verified local laboratories and coordinated home sample collection.

Built as a study in calm healthcare **UI/UX** and **Design Engineering**: cool porcelain surfaces (`#F4F6FA`), crisp `1px` hairline borders (`#DCE2EC`), deep cobalt-indigo (`#14367D`), warm amber accents (`#D97706`), and restrained motion.

## Screenshots

### Hero & Navigation

![Clarity Labs Hero](./docs/screenshots/hero.png)

### Full Page

![Clarity Labs Full Page](./docs/screenshots/full-page.png)

### Social Preview (OG)

![Clarity Labs Open Graph Preview](./public/og-image.jpg)

| Section | Preview |
| --- | --- |
| **Hero & Navigation** | Framed cobalt-indigo card with radial horizon glow, `6px` halftone dot texture, and masked gradient-blur `GooeyNav`. |
| **Interactive MagicBento** | Scrubbable report curve, interactive batch slot bars, drifting collaborative cursors, and sequential MRI procedure status. |
| **Editorial Process & Map** | Photographic 3-step workflow and API-key-free OpenStreetMap view of Purba Medinipur, West Bengal. |
| **Trust, Privacy & FAQ** | Two-column privacy commitments and accessible hairline accordion. |

## Design System

Full tokens and guidelines live in [vespera_diagnostics_design_system.md](./vespera_diagnostics_design_system.md).

- **Canvas:** `#F4F6FA`
- **Card Surface:** `#FFFFFF` (`1px` border `#DCE2EC`)
- **Primary Ink / Muted Ink:** `#0E1320` / `#526074`
- **Primary Accent:** `#14367D`
- **Secondary Accent:** `#D97706`
- **Typography:** `Roboto` + `IBM Plex Mono` (`tabular-nums`)

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 3**
- **Lucide React** icons
- **OpenStreetMap + Leaflet** (zero API key required)
- **Agentation** (dev-only UI feedback toolbar)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Environment Variables

Optional URL overrides in `.env.local`:

```env
NEXT_PUBLIC_PATIENT_WEB_URL=https://app.claritylabs.example
NEXT_PUBLIC_TECH_WEB_URL=https://tech.claritylabs.example
NEXT_PUBLIC_IOS_APP_URL=#download-app
NEXT_PUBLIC_ANDROID_APP_URL=#download-app
```

## Contributing

Contributions, issues, and feature ideas are welcome. Feel free to fork this repository and open a pull request.
