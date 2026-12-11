# Kemisto landing page

Next.js App Router, TypeScript, React and Lucide. The other project folders are untouched.

```powershell
npm ci
npm run dev
```

Production: `npm run build`, then `npm start`. Open http://localhost:3000.

## Design

UI/UX Pro Max generated `design-system/kemisto/MASTER.md` using the brief's exact search intent and `--persist`. Detailed colour, typography, landing pattern, accessibility and Next.js searches informed the implementation. Brand-specific decisions are recorded in `design-system/kemisto/pages/landing.md`.

The subsequent redesign uses the installed `design-taste-frontend` skill. Its actual layout dealer selected `collage`; its typography dealer selected Instrument Sans with DM Mono. Its brand command generated the warm neutral and emerald tokens in `design-system/kemisto/taste-brand.html`. The generated token block is used by `app/editorial.css`. Google Fonts loads these faces with swap; a local font supplies an offline fallback.

The design uses large, left-aligned type, a typography-led hero, open comparison rows, a varied bento, a dark connection section, six distinct template previews, a legible dashboard and an open testimonial layout. The skill's original motion assets provide a hero entrance and two dealt moments, with reduced-motion and no-script fallbacks. No kit source was modified.

`app/hero-motion.css` defines the responsive, centred text-only hero, with a controlled two-line headline, a narrower description, paired CTAs and a separate trust row. The right-hand product composition and its sync loop were removed at the user's request. The existing motion layer retains the headline, description and CTA entrance, with reduced-motion support.

The brief takes precedence over skill defaults: its supplied headings, demo labels, FAQ accordion, modals, nine features and six named template styles are preserved. Page sections grow with their content instead of clipping the requested content into fixed-height screens.

## Components and configuration

- `components/sections.tsx`: all major page sections as reusable server components.
- `components/interactive.tsx`: navigation, language introduction, pricing, templates, native dialogs, validation, address generation, FAQ, disclosure settings and QR demonstration download.
- `components/ui.tsx`: shared wordmark fallback, buttons, SVG QR illustration, website/mobile previews and miniature product UI.
- `lib/content.ts`: configurable annual/monthly demonstration prices, plan features, templates and FAQs.
- `app/layout.tsx`, metadata image and metadata routes: SEO, Open Graph, canonical, robots and sitemap. Structured data is rendered in the page.

No original Kemisto logo was present in the workspace. The text wordmark is a temporary fallback. Replace it in `Brand` with the original asset, preserving proportions and colours.

The Hindi selector translates navigation and the introduction; it clearly states that the detailed page remains in English. Full Hindi content remains to be supplied.

## Validation

`npm run build` and `npm run typecheck -- --noUnusedLocals --noUnusedParameters` pass. Next.js pre-renders every route. Worker-thread type checking avoids this environment's subprocess restriction without disabling type checking.

The initial desktop rendition was inspected in Chrome. Automated Chromium, the new skill's consistency checker and its finish gate could not launch in this managed Windows sandbox (`spawn EPERM`). The finish gate returned **GATE: ERROR**, not PASS. The revised design's viewport, contrast and interaction browser audit is pending; those results are not claimed as completed.

Outside the restrictive sandbox, with the server running:

```powershell
npm run test:ui
npm run audit:design
```

The Playwright suite covers 1440, 1920, 768, 375 and 390px, axe accessibility, overflow, prices, filters, native dialog keyboard focus, FAQ, address generation, validation, disclosure configuration, mobile navigation, landscape, reduced motion, QR demonstration download, assets, anchors and metadata. It saves screenshots and an audit JSON under `test-results`.

## Backend dependencies

Authentication, account creation, lead delivery, subscription payments, medicine imports, storage, sync agents/connectors, publishing, analytics, domain provisioning, real address availability and scannable QR generation need production services. All currently unavailable actions explain their demonstration state. No account, payment, lead or business information is submitted.

Integration cards show roadmap status, not active partnerships. Medicine rows, licence/profile details, timestamps, visits and stories are labelled demonstration data. Legal dialogs are demonstration notices; final policies must be supplied before a commercial launch.

Research references: [Healthcare UX playbook](https://services.google.com/fh/files/events/pdf_auto_healthcare_playbook.pdf), [product-led SaaS layouts](https://design.dev/templates/landing-pages/saas-landing-page/), [Next.js App Router](https://nextjs.org/docs/app/getting-started/installation), [Taste Skill](https://github.com/Leonxlnx/taste-skill).


## Video reference redesign

Current styles live in `app/reference.css`, replacing the previous editorial/hero-motion imports. The supplied Celestia video informed the navy/white split hero, central glass capsule, blue product chapters, pill CTAs and large footer wordmark. `components/glass-capsule.jsx` dynamically loads Three.js with an SVG fallback, capped pixel ratio, pause control, reduced-motion/mobile still state and offscreen/background suspension. No external models or textures are requested.

The final override is documented in `design-system/kemisto/pages/landing.md`; the UI/UX Pro Max design-system script was rerun with `--persist`. Desktop hero visually reviewed in native Chrome; the automated 1440/1920/768/375/390 and axe suite remains blocked by managed Windows `spawn EPERM`. No automated accessibility or viewport pass is claimed.

Backend dependencies remain: authentication, pharmacy publishing, imports, sync connectors/agent, QR generation, domain availability, analytics and billing. Forms remain honest demonstrations. Original logo asset is still needed to replace the temporary wordmark.
