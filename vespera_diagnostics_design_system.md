---
name: "Vespera Diagnostics"
description: "Editorial Clinical Luxury design system for a calm, minimal, and trustworthy consumer pathology and diagnostic laboratory booking platform."
---

# Vespera Diagnostics Design System

## Overview

Vespera Diagnostics is a consumer-focused pathology and diagnostic laboratory booking platform built around an **Editorial Clinical Luxury** aesthetic—calm, minimal, expensive, and trustworthy. Designed for mobile (390×844), it replaces noisy healthcare discount banners, hospital blues, and heavy drop shadows with warm alabaster surfaces, crisp 1px hairline borders, generous whitespace, and editorial serif typography paired with tabular monospace precision for clinical codes and pricing.

## Colors

The palette is anchored in warm alabaster (`#F7F5F0`), pure white flat cards (`#FFFFFF`) with 1px warm-stone hairline borders (`#E6E1D6`), deep charcoal ink (`#141716`), and deep botanical teal (`#1F4E46`) for primary clinical actions. Muted brass (`#B8925A`) is reserved for verified accreditation cues, active highlights, and subtle editorial rules. Semantic status pills pair soft tinted backgrounds with dark high-contrast inks.

```yaml
colors:
  surface: "#F7F5F0"
  on-surface: "#141716"
  on-surface-muted: "#5C635F"
  surface-card: "#FFFFFF"
  on-surface-card: "#141716"
  surface-subtle: "#F2F1EC"
  on-surface-subtle: "#141716"
  outline: "#E6E1D6"
  outline-strong: "#C8C6C2"
  primary: "#1F4E46"
  on-primary: "#FFFFFF"
  primary-container: "#E8F0EE"
  on-primary-container: "#1F4E46"
  secondary: "#B8925A"
  on-secondary: "#141716"
  secondary-container: "#F6EFE4"
  on-secondary-container: "#5E4111"
  status-confirmed-bg: "#E7F2EE"
  status-confirmed-ink: "#1E6B52"
  status-progress-bg: "#FFFFFF"
  status-progress-ink: "#9A6B26"
  status-cancelled-bg: "#F8EAEB"
  status-cancelled-ink: "#A63A3A"
  skeleton-base: "#EFECE5"
  skeleton-highlight: "#F9F8F4"
```

## Typography

A three-font editorial system pairs **Newsreader** for calm, authoritative screen titles and editorial greetings, **Plus Jakarta Sans** for clean UI labels and clinical descriptions, and **IBM Plex Mono** with `tabular-nums` for prices (`₹450.00`), time slots, sample tracking codes, report versions (`v1`), and booking IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-lg:
    fontFamily: "IBM Plex Mono"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Designed for a 390×844 mobile viewport with a strict 4/8/16/24/32 spacing rhythm. Generous outer padding (`24px` horizontal margins) and crisp `1px` hairline dividers (`#E6E1D6`) separate sections without nested card clutter.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
```

## Elevation & Depth

Strictly flat. Hierarchy is achieved through tonal contrast between the warm alabaster canvas (`#F7F5F0`) and pure white cards (`#FFFFFF`) bounded by `1px` hairline borders (`#E6E1D6`). Heavy drop shadows, glassmorphism blurs, and neon gradients are prohibited. The subtle floating bottom navigation bar uses a crisp `1px` hairline border with minimal, barely perceptible ambient lift.

## Shapes

Cards use an `18px` corner radius (`rounded-card`) for a composed, tactile feel. Action CTAs, filter chips, and status pills use full pill radii (`9999px`). Form inputs and segmented controls use `12px` (`rounded-md`).

```yaml
rounded:
  sm: 8px
  md: 12px
  card: 18px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are quiet, measured, and strictly limited to opacity, color, and subtle transform—never animating layout geometry.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, clinical, reassuring, and unhurried. Never use marketing hype, urgency timers, or discount percentages.
- **Formatting:** Prices always use `₹` with two decimal places in `IBM Plex Mono` (`₹450.00`). Dates use `DD MMM YYYY` and time slots use `07:00 – 07:30 AM`.
- **Negative Constraints:**
  - Never use generic hospital blues, neon gradients, heavy drop shadows, or cluttered nested cards.
  - Never use bright red warning triangles, cartoon/robot illustrations, or emoji icons.
  - Use refined thin-stroke icons (`Material Symbols Outlined` at weight 300) and balanced negative space throughout.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
