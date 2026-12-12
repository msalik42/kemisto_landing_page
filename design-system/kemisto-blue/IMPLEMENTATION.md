# Blue theme implementation

Owner request: change website theme to blue while preserving the existing logo colours. This is a colour migration, not a layout, type or interaction redesign.

The generated MASTER.md is retained as research. Its cyan/green and neumorphism suggestions are not adopted: the explicit request calls for blue, and the existing interface should retain its flat editorial treatment. The skill's focused SaaS colour search recommends #1E40AF, #F8FAFC, #1E293B and #475569. Those form the shared implementation palette. Existing type, spacing, responsive rules and reduced-motion behaviour remain.

| Role | Value |
| --- | --- |
| Primary action | #1E40AF |
| Hover action | #1E3A8A |
| Dark section/sidebar | #0B1D3A |
| Main text | #172B4D |
| Secondary text | #475569 |
| Page | #F8FAFC |
| Surface | #FFFFFF |
| Soft surface | #EFF6FF |
| Borders | #CBD5E1 |
| Focus | #1E40AF |

Scope: landing page, business admin and superadmin interface. Public pharmacy templates retain their selectable palettes; only platform focus styling changes there. Logo SVGs, favicons, embedded logo paths, app icon artwork, printable QR branding and pharmacy illustration are preserved. Green remains valid for success/stock indications. Template previews and integration brand colours remain independent.

Audit: inspect primary/secondary text and button contrast, visible keyboard focus, dark-section foregrounds and the stock enquiry table. No layout properties or font sizes should change in this migration. Build all four apps and verify approved logo files remain byte-for-byte equal to the selected logo kit.
