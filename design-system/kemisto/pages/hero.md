# Hero Page Overrides

> **PROJECT:** Kemisto
> **Generated:** 2026-12-12 02:42:42
> **Page Type:** Landing / Marketing

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 1200px (standard)
- **Layout:** Full-width sections, centered content
- **Sections:** Hero (value prop) > Feature grid/cards (4-6) > Use cases or benefits > Social proof or logos > CTA

### Spacing Overrides

- No overrides — use Master spacing

### Typography Overrides

- No overrides — use Master typography

### Color Overrides

- **Strategy:** Brand primary + card bg #FAFAFA. Feature icons accent. CTA contrasting.

### Component Overrides

- Avoid: Ignore accessibility motion settings
- Avoid: Random font sizes
- Avoid: Animate everything that moves

---

## Page-Specific Components

- No unique components for this page

---

## Recommendations

- Effects: @keyframes text animation, typing effect, background-clip: text, GSAP ScrollTrigger, split text
- Animation: Check prefers-reduced-motion media query
- Typography: Use consistent modular scale
- Animation: Animate 1-2 key elements per view maximum
- CTA Placement: Hero (sticky) + After features + Bottom


## Current hero repair / user screenshot
The working page was restored to the white capsule design; preserve that current direction. Use a two-column grid with one complete, visible h1 and adjacent artwork. Description, primary/secondary actions and trust details share one left column. Remove the far-right duplicate headline and oversized cropped wordmark. Keep the capsule in its own relative grid cell, max-width 430px and height 480px, rather than absolutely over the copy. Scope the repair in app/hero.css with the hero--balanced class to isolate it from earlier layout rules. Tablet uses a narrower illustration column; mobile below 650px stacks copy, full-width 50px controls and a 260x290px illustration. Preserve language selection, demo dialog and reduced-motion behavior.

Verification: production build and strict TypeScript unused checks pass; SSR contract checks pass; native Chrome desktop visual inspection completed at 1920px. Automated cross-viewport audit remains unavailable due the existing Windows spawn EPERM restriction. No mobile visual pass is claimed.
