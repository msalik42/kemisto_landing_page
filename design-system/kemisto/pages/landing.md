# Kemisto ? video reference design system

This page overrides the generated MASTER.md. The exact mandatory search was executed with --persist; existing files are preserved by that script. User direction takes precedence over generic glassmorphism and the earlier warm green revision.

## Reference and composition
Local reference: original-013e6ada18fde424f56b4e51c59136ca.mp4, 22.997 seconds, 1600 ? 1200. Inspected the full clip using Video Understanding. Hero at 20 seconds: split navy typography around a blue glass object; feature panels at 5 seconds; open section headings and blue panels at 7.5?12.5 seconds; large blue footer at 17.5 seconds. Adapted the tooth into an original pharmacy capsule, preserving Kemisto content. No reference footage, dentistry imagery or customer claims are shipped.

## Tokens and implementation
- White ground; navy #0b3679; blue primary #125ca8; panels #315e96 and #184a82; pale blue #edf7fc; body #526781. Emerald reserved for product status. All shared tokens in app/reference.css.
- Instrument Sans 400?600; local Jakarta fallback; DM Mono for process numbers. Heading 32?72px, marketing body 14?16px, supporting information 12px. Product miniatures intentionally smaller.
- 1440px maximum container, 48px desktop / 32px tablet / 24px mobile gutters. 8px rhythm, 68?110px chapter spacing. 8?12px panel radii; pill CTAs.
- Hero split text, animated translucent capsule, faint background wordmark. No hero browser or phone preview. Mobile places full headline and CTAs before the sculpture.
- Features retain varied product miniatures, setup four connected steps, integrations honest roadmap, six original HTML templates, dashboard, configurable transparency, pricing toggle, URL demonstration, explicit story placeholders, FAQ and modal onboarding.
- UI/UX Pro Max guidance used: contrast 4.5:1, visible focus, 44px targets, reduced motion, CTA hierarchy, reserved visual dimensions, server components and small client islands.
- Three.js dynamically imported after hydration. Single capped-DPR canvas, no remote textures, pause control, stops scheduling frames offscreen/hidden/on mobile/reduced motion, disposes resources. SVG fallback remains server rendered.

## Final audit
Source review: semantic one-h1 structure, labelled controls, native dialog, FAQ aria-expanded and regions, keyboard focus, demonstration disclosures, no fictional integrations or testimonials. Build and strict TypeScript checks run. Desktop hero visually inspected in native Chrome at 1920px. Automated five-viewport/axe audit is blocked by Windows spawn EPERM; do not claim it passed. Responsive rules cover 1440/1920/768/375/390; remaining visual verification recorded in README.

Original logo asset is absent. Existing text wordmark remains a temporary fallback.


## Template collection revision
The user requested closer alignment with the video. Replaced the category filter pills and repeated cards with an open numbered list of six templates beside one large blue product stage. Desktop and mobile previews update together on selection; active heading is announced politely, buttons expose aria-pressed and aria-controls, preview modal and onboarding retain the selected template. Mobile uses a two-column selection list followed by the complete stage. Source: components/interactive.tsx, components/sections.tsx and app/templates.css. Removed obsolete gallery rules from globals.css and reference.css. Build and strict TypeScript checks pass; Playwright UI suite updated for selection and modal continuity but execution is blocked by spawn EPERM. Native Chrome inspection was interrupted by detected user input, so no final visual pass is claimed for this revision.
