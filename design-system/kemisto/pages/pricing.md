# Single-plan pricing

Use the current navy/blue palette, white surfaces and readable 16px feature text. Replace all three tier cards with one two-column plan card, stacked below 680px.

- Kemisto Complete includes all current features, without tier comparisons.
- First 6 months: INR 0 monthly subscription, plus INR 500 one-time registration per branch. Six-month total INR 500 per branch.
- Starting in month 7: INR 299 per month per pharmacy branch. No yearly billing option.
- Six-month terms and renewal belong in the same visible card. The per-branch unit must appear beside the renewal amount.
- Keep billing connectors and custom domains separately labelled coming soon. This landing update does not implement payment collection or change API/admin subscription records.
- Pricing amounts and feature list live in `lib/content.ts`.
- Preserve English/Hindi, clear headings, visible focus, primary CTA and mobile reflow.

- Highlight the six-month subscription promotion in a white banner spanning the plan card. Eligibility is limited to the first 1,000 stores; registration fees still apply. Withdrawal applies to new registrations. Show no remaining-slot count or countdown. Eligibility is confirmed during onboarding; automated quota enforcement is not implemented.

- Refinement: remove the active-status badge. Use a compact white offer header, navy pricing panel with a high-contrast white CTA, and a white features panel with two columns at wide widths. Stack on phones; preserve all fees, per-branch renewal and promotion terms.
