# Kemisto landing page

Next.js App Router, TypeScript, React and Lucide. Product information is aligned with the business admin. All preview data on this page is illustrative.

```powershell
npm ci
npm run dev
```

Production: `npm run build`, then `npm start`. Open http://localhost:3000.

Copy `.env.example` to `.env.local` to configure `NEXT_PUBLIC_ADMIN_URL`. It defaults to the existing local workspace at http://localhost:3001; set the deployed HTTPS admin URL before publishing. Login, Get Started and onboarding handoffs use this address. Account creation takes place in the admin, not on the landing page.

## Design

The page uses the blue Open K identity, a matching chemist illustration, a sample public stock listing and six product chapters. The active styles are in `app/globals.css`, `app/templates.css` and `app/dispensary.css`. Headlines use Georgia and the interface uses the locally bundled Plus Jakarta Sans. Existing layout, spacing and motion are preserved.

UI/UX Pro Max generated the master design system with the project search intent and the supported persist option. The pharmacy-specific decisions are in `design-system/kemisto/pages/dispensary.md`.

## Components and configuration

- `components/sections.tsx`: reusable, locale-aware sections, pre-rendered by Next.js and updated through React when the language changes.
- `components/interactive.tsx`: navigation, language introduction, annual plan references, 12 templates, native dialogs, workspace handoffs, address generation, FAQ, disclosure previews and QR export guidance.
- `components/ui.tsx`: approved logo, buttons, SVG QR illustration, light/dark website previews and miniature product UI.
- `lib/content.ts`: admin URL, annual reference prices, plan notes, matching template definitions and FAQs.
- `app/layout.tsx`, metadata image and metadata routes: SEO, Open Graph, canonical, robots and sitemap. Structured data is rendered in the page.

Approved Open K artwork is in `public/branding/`, with matching favicons and social metadata. Source artwork and distribution scripts live in the separate `logo-design` repository.

The dashboard section uses the supplied desktop product image at `public/kemisto-medicine-inventory.webp` (1448 × 1086). Lossless WebP reduces it from 1,593,787 to 925,910 bytes with identical decoded RGBA pixels. It is lazy-loaded, scales to its container and bypasses Next.js image recompression to retain lossless quality.

The QR section follows the dashboard and uses the latest supplied image at `public/kemisto-qr-code-tools.webp` (1448 x 1086), with branch generation, PNG/SVG download and A5/A4 printing information. It is losslessly compressed from 1,629,801 to 904,764 bytes, with identical decoded RGBA pixels. It is responsive, lazy-loaded and served without further recompression.

English/Hindi now applies across the full landing page: sections, FAQs, plans, forms, buttons, dialogs, footer, image descriptions and accessible labels. `lib/hi.json` is the central Hindi catalogue; `lib/i18n.ts` handles lookup/interpolated dialog titles, and `components/language.tsx` supplies React translation boundaries. The choice is saved in localStorage, restored after hydration and reflected in the document language and title. Storage being disabled does not prevent switching. Links, typed store names and generated subdomains remain intact. Branding, software names and text embedded in the supplied screenshots remain in their original form; image descriptions are translated. The external text-splitting animation is disabled on translated headings so it cannot overwrite React's content; whole-element entrance animation remains.

Run `npm run test:i18n` for catalogue coverage, React-rendered Hindi/English sections, translated form labels, preserved input/URL values and dialog-title round trips. The browser suite also checks page-wide switching and persistence across reloads; it still requires an available browser host.

The template section is a static 12+ template showcase with the supplied Emerald Healthcare desktop and mobile images visible together. There are no template-selection, preview or screen-switch buttons in this section. The live-demo button and its preview modal have been removed; signup and information dialogs remain. Files in `public/templates/` use exact lossless WebP (desktop: 913,494 bytes, 43.9% smaller; mobile: 1,147,766 bytes, 40.3% smaller), with original decoded RGBA pixels. Other product content and admin template selection are unchanged.

## Validation

`npm run build` and `npm run typecheck -- --noUnusedLocals --noUnusedParameters` pass. Next.js pre-renders every route. Worker-thread type checking avoids this environment's subprocess restriction without disabling type checking.

The initial desktop rendition was inspected in Chrome. Automated Chromium, the new skill's consistency checker and its finish gate could not launch in this managed Windows sandbox (`spawn EPERM`). The finish gate returned **GATE: ERROR**, not PASS. The revised design's viewport, contrast and interaction browser audit is pending; those results are not claimed as completed.

Outside the restrictive sandbox, with the server running:

```powershell
npm run test:ui
npm run audit:design
```

The Playwright suite covers 1440, 1920, 768, 375 and 390px, axe accessibility, overflow, annual plan references, all 12 templates, a dark preview, dialog keyboard focus, FAQ, address generation, workspace handoffs, disclosure previews, mobile navigation, landscape, reduced motion, QR guidance, assets, anchors and metadata. It saves screenshots and an audit JSON under `test-results`. The updated browser suite has not been run in this environment.

## Backend dependencies

The existing admin/API implement business sign-in, medicine CRUD, CSV import/export, profile and photo editing, weekly IST schedules, location pins, publishing, editable subdomains with availability checks, 12 templates (nine light/three dark), branch and staff management, and branded QR export/printing. These are described as available workspace features, not fake landing-page submissions.

The landing address generator remains a local illustration; it does not reserve or check an address. Disclosure toggles and sample QR graphics remain previews. The fake signup form and non-scannable download have been replaced by workspace handoffs and export guidance. Account operations and real QR generation occur in the admin.

CSV requires UTF-8, at most 1 MB and 10,000 rows. Export Excel workbooks to CSV first; direct .xlsx imports are not supported. Billing connectors and the Windows agent are planned. Custom domains are Coming soon. Analytics, inventory connections, Support, Activity and Plan & invoices menu items are hidden in the current admin; recent activity remains on Overview. Email invitations and recovery need configured email delivery.

Annual prices match the admin's configured reference values. Monthly values were removed because no monthly plan is configured there. No checkout is implemented here; the cards are informational and do not imply enforced feature entitlements. Final policies and commercial terms still need publication.

Integration cards show roadmap status, not active partnerships. Medicine rows, licence/profile details, timestamps, visits and stories are labelled demonstration data. Legal dialogs are demonstration notices; final policies must be supplied before a commercial launch.

Research references: [Healthcare UX playbook](https://services.google.com/fh/files/events/pdf_auto_healthcare_playbook.pdf), [product-led SaaS layouts](https://design.dev/templates/landing-pages/saas-landing-page/), [Next.js App Router](https://nextjs.org/docs/app/getting-started/installation), [Taste Skill](https://github.com/Leonxlnx/taste-skill).

## Find medicine and nearby pharmacies

The homepage hero includes a simple **Find a medical store near me** button. It opens `/search`, where visitors enter a medicine name. Submitting the search updates `/search?q=...`, where visitors can search by city/area or explicitly share their location. Numbered pagination shows eight pharmacies per page. Radius options are 5, 10, 25 and 50 km.

Search reads real public pharmacy inventory through `POST /api/medicine-search` and the Node API. Only published, unsuspended pharmacies with a matching in-stock medicine are included. Cards show matching packs/prices, stock-update times and store website/call/directions links. Storefront links preserve wildcard subdomains and the development frontend port. Known development fixtures are labelled sample pharmacies.

Nearby sorting requires a saved map location in the pharmacy's Admin profile. Unmapped stores are excluded from distance-based results and remain discoverable by city/area. Results without visitor coordinates show no invented distances. Coordinates are requested only by **Use my location**, held in memory across client navigation, and sent in a POST body. Refresh clears them; they are not written to URLs, browser storage or cookies. Permission denial, timeouts and insecure contexts retain city search as a fallback. Browser location requires HTTPS in production (localhost works for development).

Set server-only `API_URL` to the Node API and `LANDING_ORIGIN` to the exact deployed landing origin (scheme + hostname + port, no trailing slash). See `.env.example`. The API proxy does not forward authentication cookies, returns no-cache responses and restricts request size and origin. The search page has `noindex` metadata and no-referrer headers. Existing landing sections remain static; search results are fetched fresh after a visitor's query/location choice. No geocoding provider or paid maps key is required.

Components: `components/medicine-search.tsx`, `components/medicine-location.tsx`. Design tokens/layout: `app/medicine-search.css` and the persisted `design-system/kemisto/pages/medicine-search.md`. New search UI supports the existing English/Hindi selector.

Validation: `npm run test:search`, `npm run test:i18n`, `npm run typecheck`, `npm run build`. API unit tests and an optional rolled-back MySQL integration check cover stock visibility, coordinate sorting and literal wildcard matching. See the API README for the database check command.


## Permanent QR redirects

`/q/:code` is a dynamic, no-store route backed by the API's public resolver. Ready codes return HTTP 302 to the mapped branch's current subdomain. Unassigned codes show an activation message; unknown/disabled/unavailable codes never redirect. Set `STOREFRONT_BASE_DOMAIN=kemisto.com` in production (localhost for development) to match the API's `BASE_DOMAIN`; it is an explicit redirect allowlist. API access uses `API_URL`; scans do not require a customer account and do not load the marketing page. The route sends noindex/nofollow and no-referrer headers.
