# Kemisto / oSaaS reference override

This is the current page design. It supersedes landing.md and the generated generic palette where they conflict with the latest user reference.

## Reference
https://html.themexriver.com/osaas/index-1.html and the full-page screenshot supplied by the user. The URL could not be opened by the web tool; the actual screenshot supplied the design evidence. No vendor HTML, images, brand marks, claims, portraits or client logos were copied.

## Art direction
Dark navy header and hero; cobalt asymmetric arc; oversized angled pharmacy dashboard; mixed bold/light type; coral accent labels; open white feature columns; pale lavender chapters; cobalt pricing highlight; white inset footer over navy. The latest reference authorizes the hero's right-side dashboard composition, superseding the prior text-only/capsule directions. No fake counters or customer endorsements.

## Tokens
- Navy #1b284c, primary #343ed4, primary hover #2630b5, ink #1b284c, muted #586780, surface #f8f8fe, border #e5e8f2.
- Coral #c8384b for text on white, #ff5968 with navy text for the hero CTA. Emerald retained in product availability/status.
- Instrument Sans 400/600/700 with local Jakarta fallback, DM Mono for selection indices. Display 43-66px, section titles 32-48px, body 14-16px. Product miniatures are intentionally smaller and exposed as labelled images.
- Container 1240px, 32px desktop gutters, 24px mobile gutters; 65-108px section padding. Square buttons and 3-5px panels, with bigger rounding reserved for the inset footer and dashboard frame.

## Implementation and audit
Server-rendered HeroDashboard component with HTML/SVG, no WebGL, textures, external images or new dependencies. Hero text entrance and the two existing Taste moments retained. Accessible buttons and forms, aria-pressed selection, native dialog, FAQ regions, visible focus, 44px touch targets, reduced-motion handling. Hero art is clipped inside its section to avoid page overflow; mobile stacks copy above the composition. Template studio preserves all six choices.

UI/UX Pro Max exact mandatory design intent executed again with --persist; generic MASTER recommendations are preserved. Next.js search: Server Components by default, interactive client leaf components only. User art direction overrides generic glassmorphism, random palette and former kit hero selection.

Final source review: semantic hierarchy, configurable plans, honest demo labels, no unverified integration availability, no government approval claims, no fabricated proof. Production build and strict TypeScript checks pass. Desktop native Chrome review completed for hero, features and pricing; monthly toggle and yearly restoration verified. Automated 1440/1920/768/375/390 viewport and axe suite remains blocked by Windows spawn EPERM. No full browser audit PASS is claimed. Original logo asset remains unavailable.
