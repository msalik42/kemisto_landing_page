# Kemisto landing page

Next.js App Router, TypeScript, React and Lucide. The other project folders are untouched.

```powershell
npm ci
npm run dev
```

Production: `npm run build`, then `npm start`. Open http://localhost:3000.

## Design

The current page uses an original chemist storefront illustration, a sample public stock listing and three product chapters. The active styles are in `app/globals.css`, `app/templates.css` and `app/dispensary.css`. Headlines use Georgia and the interface uses the locally bundled Plus Jakarta Sans. The storefront is a static vector with a reduced-motion-aware entrance.

UI/UX Pro Max generated the master design system with the project search intent and the supported persist option. The pharmacy-specific decisions are in `design-system/kemisto/pages/dispensary.md`.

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
