# Hero refinement ? approved storefront image

Retain the current navy/blue identity, Georgia editorial headings, Jakarta body, and supplied lossless storefront WebP. This overrides obsolete capsule and green hero directions in earlier page notes.

- Clear hierarchy: short audience label, complete headline, one-paragraph explanation, primary account CTA, quiet feature anchor, two factual benefits.
- Give the storefront more space; remove the visual gap from transparent padding using layout only. Preserve the image file and its proportions.
- Separate the consumer medicine-search link in a ruled row below the business message. No search form, demo modal, fabricated stats or floating UI cards.
- Existing responsive image dimensions reserve space; retain LCP priority and provide sizes. Next.js skill search verified these image-sizing recommendations. The landing-pattern search returned a funnel pattern that does not fit this targeted refinement and was not adopted.
- Stack at 900px, use full-width primary CTA on small phones, retain visible focus and 44px minimum controls. Existing entrance animation remains reduced-motion aware.

## Verification
- Inspected native Chrome render at 1920px and device emulation at 375px: readable text, full-width mobile CTA, intact storefront and no visible horizontal overflow. Tablet checks were interrupted by manual input; no tablet visual pass is claimed.
- TypeScript, production build, six localization tests and five medicine-search tests passed.
- Audited scoped styles for visible focus, contrast, labelled icons, 44px controls, image aspect ratio, and existing reduced-motion behavior.
