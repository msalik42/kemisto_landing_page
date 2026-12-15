# Become A Partner Page Overrides

> **PROJECT:** Kemisto
> **Generated:** 2026-12-14 23:06:07
> **Page Type:** General

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 1200px (standard)
- **Layout:** Full-width sections, centered content

### Spacing Overrides

- No overrides — use Master spacing

### Typography Overrides

- No overrides — use Master typography

### Color Overrides

- No overrides — use Master colors

### Component Overrides

- Avoid: Show only a top-level error without identifying each invalid field
- Avoid: Force linear unskippable tour
- Avoid: No feedback after submit

---

## Page-Specific Components

- No unique components for this page

---

## Recommendations

- Effects: Inner+outer shadows (subtle, no hard lines), soft press (200ms ease-out), fluffy elements, smooth transitions
- Forms: Show a specific error below the input and reference it with aria-describedby
- Onboarding: Provide Skip and Back buttons
- Forms: Show loading then success/error state

## Implementation decisions
- Retain Kemisto navy/blue brand, Georgia headings and Jakarta body; override generated soft-shadow suggestions with existing flat white surfaces and 4?8px corners.
- Three steps: contact/location, experience, review/consent. Back navigation preserves values; focus moves to step heading.
- Native labelled required controls, 16px inputs, 48px targets, inline browser validation, live error and confirmed success states.
- Country and state fixed to India / Uttar Pradesh; cities loaded from seeded database. No fabricated geography, metrics or earnings.
- One-column form at 680px; no decorative images, carousels or animation except a reduced-motion-aware loading indicator.

## Final audit
- Checked native labels, browser required-field validation, visible focus, 48px text controls, checkbox labels with 44px rows, reduced-motion loading, max-width and mobile reflow rules.
- Confirmed rendered desktop page in Chrome at 1920px: readable navy text, white form, loaded city selector, sticky header and no horizontal overflow visible. Browser automation host was unavailable; native Chrome inspection was used. Other viewport sizes were not visually tested.
- English/Hindi SSR tests, TypeScript and production builds passed. Database save/review integration passed inside a rolled-back transaction.
