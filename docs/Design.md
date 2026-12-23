---
name: "VibeStack"
description: "A crisp, high-clarity light-mode design system for a guidance website with clean surfaces, strong hierarchy, and a single accent."
---

## Overview

VibeStack is a guidance website that helps people choose and start their tools and workflows. The visual language balances **Utilitarian Minimalism** with **Tactile Clarity**: pure white surfaces rest on a cool off-white canvas, separated by crisp 1px borders rather than heavy shadows.

The personality is clear, trustworthy, and approachable. Strong typographic hierarchy, a single highlighter-yellow accent, and color-coded category dots make dense option lists scannable at a glance without feeling sterile or overwhelming.

## Colors

The palette pairs a high-trust cobalt blue primary for core actions with a bright highlighter-yellow accent that draws focus to key value propositions. Neutral surfaces stay clean and bright in light mode, while a companion dark mode preserves contrast and clarity.

- **Primary (`#1D4ED8`):** Cobalt blue reserved for primary CTAs (for example, `Get my stack`, `Choose file`) and active focus states.
- **Secondary (`#18181B`):** Deep charcoal ink used for the active navigation item and high-emphasis badges.
- **Accent (`#FACC15`):** Highlighter yellow used sparingly behind hero display callouts. Always paired with dark ink (`#111827`).
- **Surface & Canvas (`#F8F9FA` / `#FFFFFF`):** Cool off-white page canvas supporting pure white cards and chips.
- **Category & Status Dots:** Distinct 6px–8px circular indicators, for example `info` blue for build tools, `purple` for AI agents, `teal` for security and deployment, `warning` amber for budget-friendly options, `success` green for free options, and `error` coral for items that need caution.

```yaml
colors:
  accent: "#FACC15"
  on-accent: "#111827"
  success: "#16A34A"
  warning: "#F59E0B"
  error: "#EF4444"
  info: "#3B82F6"
  purple: "#8B5CF6"
  pink: "#EC4899"
  teal: "#14B8A6"
  light:
    primary: "#1D4ED8"
    on-primary: "#FFFFFF"
    secondary: "#18181B"
    on-secondary: "#FFFFFF"
    surface: "#F8F9FA"
    on-surface: "#111827"
    surface-container: "#FFFFFF"
    on-surface-variant: "#52525B"
    outline: "#E4E4E7"
    outline-dashed: "#D4D4D8"
  dark:
    primary: "#8CA8FF"
    on-primary: "#00174B"
    secondary: "#F4F4F5"
    on-secondary: "#18181B"
    surface: "#111113"
    on-surface: "#F4F4F5"
    surface-container: "#18181B"
    on-surface-variant: "#A1A1AA"
    outline: "#27272A"
    outline-dashed: "#3F3F46"
```

## Typography

VibeStack uses a clean geometric-grotesque pairing for legibility across dense option lists, paired with a monospace face for keyboard shortcuts, code snippets, and version or file-format labels.

- **Display & Headings (`Plus Jakarta Sans`):** Bold, tightly tracked headings give the hero statement and section headers strong visual authority.
- **UI & Body (`Inter`):** Neutral, high-x-height sans-serif for navigation, labels, and multi-line descriptions.
- **Technical & Shortcuts (`JetBrains Mono`):** Used for keyboard hints, code, prompts, and numeric counts.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 50px
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.015em
  title-sm:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: -0.01em
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-xs:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.04em
  mono-xs:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Split Layout**: a fixed left navigation rail on desktop paired with a fluid main area constrained to a 1120px max-width container. A strict 4px/8px base unit governs internal padding, gaps, and section rhythm.

- **Desktop (>= 1024px):** Persistent left sidebar (`224px`), a split hero (copy left, input or questionnaire right), and a multi-column card grid.
- **Tablet (768px–1023px):** Collapsible sidebar drawer, stacked hero, and a 2-column card grid.
- **Mobile (< 768px):** Top header bar with a menu trigger, full-width stacked content, wrapping action chips, and single-column cards.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 32px
```

## Elevation & Depth

The system relies on **Low-Contrast Outlines** and surface contrast rather than drop shadows. Every card, button, input, and chip sits flat on the canvas with a crisp `1px solid` border (`outline`). Depth is communicated by placing pure white (`#FFFFFF`) containers atop the cool off-white (`#F8F9FA`) background, with drop areas distinguished by a `1.5px dashed` border (`outline-dashed`). Hover states subtly darken the border color rather than lifting elements with heavy shadows.

## Shapes

Corner radii follow a clear hierarchy from compact labels up to full-pill chips:

- **Labels & Nav Items (`sm` / `6px`–`8px`):** Crisp, slightly rounded rectangles for navigation, inputs, and small badges.
- **Buttons & Cards (`md` / `10px`–`12px`):** Friendly yet structured corners for primary CTAs and content cards.
- **Large Containers (`lg` / `16px`):** Generous rounding for the primary input or questionnaire panel.
- **Pills & Status Dots (`full` / `9999px`):** Full pill geometry for option chips, category badges, and status indicators.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and utilitarian. There are no decorative looping animations or springy overshoots. Hovering over chips or cards produces a fast border and background tint shift, while panels enter with a crisp deceleration curve. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, `background-color`, and `border-color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Direct, plain-language, and encouraging. Assume the reader may be new to the subject. Explain terms the first time they appear, and avoid jargon-heavy marketing.
- **Capitalization:** Sentence case for descriptions and secondary actions (for example, `Get my stack`, `See the build plan`). Title Case for tool names and category labels.
- **Terminology:** Use consistent names for tools, agents, and skills. Name the free option and the paid option clearly every time.
- **Labels & Actions:** Action buttons use clear verb-noun phrases (`Choose file`, `Copy prompt`, `Get my stack`).
- **Numbers & Technical Copy:** Use exact figures where they matter (`Free tier`, `$20/month`), and standard uppercase format codes such as `JSON` or `PDF`. Always note that prices and limits change and should be checked on the vendor's site.
