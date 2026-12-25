---
name: "Clarity Labs"
description: "Editorial clinical design system for Clarity Labs, a calm, modern community pathology and diagnostic laboratory booking platform."
---

# Clarity Labs Design System

## Overview

Clarity Labs is a community pathology platform connecting patients with verified local diagnostic laboratories and coordinated sample collection teams. Its visual identity pairs **Cool Porcelain** surfaces (`#F4F6FA`), crisp `1px` slate hairline borders (`#DCE2EC`), deep obsidian navy ink (`#0E1320`), **Deep Cobalt Indigo** (`#14367D`) for primary actions and hero presence, and **Warm Amber** (`#D97706`) for subtle indicators and highlights.

## Colors

```yaml
colors:
  surface: "#F4F6FA"
  on-surface: "#0E1320"
  on-surface-muted: "#526074"
  surface-card: "#FFFFFF"
  on-surface-card: "#0E1320"
  surface-subtle: "#EAF0F8"
  on-surface-subtle: "#0E1320"
  outline: "#DCE2EC"
  outline-strong: "#B8C4D6"
  primary: "#14367D"
  on-primary: "#FFFFFF"
  primary-container: "#E8EEFC"
  on-primary-container: "#14367D"
  secondary: "#D97706"
  on-secondary: "#FFFFFF"
  secondary-container: "#FEF3C7"
  on-secondary-container: "#92400E"
  status-confirmed-bg: "#E6F4F1"
  status-confirmed-ink: "#0F766E"
  status-progress-bg: "#FFFFFF"
  status-progress-ink: "#B45309"
  status-cancelled-bg: "#FEE2E2"
  status-cancelled-ink: "#B91C1C"
```

## Typography

A clean two-font system built around **Roboto** (Variable) for display headlines, section titles, and UI copy, paired with **IBM Plex Mono** (`tabular-nums`) for sample codes, time slots, and technical cues.

```yaml
typography:
  display-lg:
    fontFamily: "Roboto"
    fontSize: 78px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: "Roboto"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Roboto"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.025em
  headline-md:
    fontFamily: "Roboto"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
  body-lg:
    fontFamily: "Roboto"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: "Roboto"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Roboto"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.06em
```

## Layout & Surfaces

- Generous whitespace with a `max-w-6xl` container (`20px` to `32px` horizontal padding).
- Sections are separated by crisp `1px` hairline borders (`#DCE2EC`).
- **Elevation:** Mostly flat. Hierarchy relies on tonal contrast between `#F4F6FA` canvas and `#FFFFFF` cards, with subtle ambient light reserved for interactive MagicBento spotlights and the floating `GooeyNav` pill.
- **Hero Treatment:** Framed full-width `14px` rounded deep cobalt-indigo card (`#14367D`) with layered radial lighting, a luminous ice-blue/porcelain horizon glow at the bottom center, and a fine `6px × 6px` fading halftone dot texture.
- **Navigation:** Sticky `Navbar` with a masked vertical gradient blur (`backdrop-blur-md` + CSS `mask-image` linear fade) so there is zero hard cutoff edge, centering a light-theme `GooeyNav` pill (`Home`, `How it works`, `FAQ`).

## Shapes

```yaml
rounded:
  badge: 6px
  panel: 10px
  cta: 13px
  hero: 14px
  bento: 20px
  pill: 9999px
```

## Motion & Micro-interaction

- Respects `prefers-reduced-motion` globally.
- Interactive transitions use smooth `150ms` to `220ms` ease-out color/border shifts.
- **MagicBento (`HowItWorks`):** 4-column interactive light-theme grid (`glowColor="#14367D"`) featuring scrubbable report curves, interactive batch slot bars, continuously drifting collaborative cursors, sequential MRI diagnostic procedure status animation, orbiting hub packets, and privacy toggle indicators.

## Key Sections

1. **Navbar:** Brand wordmark (`Clarity Labs.` with amber period), `GooeyNav`, `Technician Portal`, and `Book a Test`.
2. **Hero:** Framed cobalt-indigo card with centered headline, subcopy, `Book on Web`, and `Download Patient App`.
3. **NetworkStrip:** Four-column capability strip (`Verified Local Labs`, `Home Collection & Lab Visit`, `Cluster-Routed Slots`, `Private PDF Reports`).
4. **HowItWorks (`MagicBento`):** Interactive 6-card editorial bento showcase.
5. **ProcessSection:** Three photographic editorial steps (`01 Find your lab`, `02 Choose your collection`, `03 Receive your report`).
6. **LabNetworkSection (`BengalLabMap`):** API-key-free OpenStreetMap view centered on Purba Medinipur, West Bengal with custom cobalt-and-amber labeled lab pins.
7. **TrustPrivacySection:** Centered editorial heading with a two-column hairline list of privacy commitments.
8. **FaqSection (`#faq`):** Centered accordion answering core patient and booking questions.
9. **FinalCtaSection:** Full-width cobalt-indigo closing banner with warm white typography.
10. **Footer:** Minimal four-column hairline footer.

## Voice & Content Rules

- **Tone:** Calm, clear, trustworthy, and unhurried.
- **Punctuation:** Avoid em dashes across all UI copy and metadata.
- **No fake claims:** Avoid fabricated user counts, fake accreditation numbers, or unsupported security certifications.
