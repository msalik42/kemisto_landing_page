# Medicine search - page design system

Generated with UI/UX Pro Max `--design-system --persist --page medicine-search` using the original Kemisto pharmacy SaaS search intent. Next.js and UX searches covered search forms, loading states, location permission and no-result recovery.

## Refinements for the established Kemisto brand

The existing user-selected blue theme takes precedence over generated palette/style suggestions. Use primary #1e40af, hover #1e3a8a, navy #0b1d3a, ink #172b4d, muted #475569, white and background #f8fafc. Reuse Jakarta/body typography and Georgia headings. Use flat surfaces and restrained 4-6px corners; no glass, decorative gradients, fabricated statistics or stock photos.

## Layout

The homepage hero has one simple outlined consumer button, Find a medical store near me, below its existing pharmacy-owner actions. It links to /search; do not show search inputs or an extra strip above the hero. On the search page, use labelled medicine/city fields with one search CTA; stack these fields on mobile. Results use a readable 1120px maximum container and one column of practical pharmacy rows, with medicine pack/price/availability, update time and contact actions.

## Interaction and accessibility

Request geolocation only after a clear button click. Keep precise coordinates in memory and in POST request bodies, never URLs or browser storage. Provide city/area fallback, visible permission/error feedback, a 5/10/25/50km filter, explicit empty states, repeat-search retry and non-duplicated numbered pagination. Show distances only when computed from saved map coordinates. Display only published, unsuspended stores with matching positive stock; label development fixtures as sample pharmacies.

Use semantic forms, labels, visible focus, Lucide icons, minimum 44px targets, 16px inputs, no horizontal overflow and reduced-motion support. Preserve English/Hindi switching and all existing B2B sections. Cancel stale requests. Do not claim inventory is guaranteed or that unknown distances are nearby.
