# MINOVA Storefront Constitution

## Product identity
- Product name: MINOVA.
- Positioning: premium Vietnamese technology retailer for Apple laptops, Windows laptops, monitors, and curated accessories.
- Brand line: "Technology for What's Next."
- Visual direction: balanced premium discovery and commercial clarity. Use the approved Homepage reference image and the MINOVA Premium Tech Commerce design-system document as the source of truth.

## Non-negotiable design principles
1. Product-first clarity: real product imagery, readable specifications, transparent prices, stock status, and clear actions.
2. Premium restraint: generous whitespace, crisp alignment, subtle hairline borders, restrained shadows, and purposeful motion.
3. Brand consistency: use the approved MINOVA color, typography, spacing, shape, and motion tokens. Do not invent alternate brand palettes.
4. Responsive by design: desktop, tablet, and mobile layouts must be intentionally composed, not merely scaled down.
5. Accessible interaction: semantic HTML, keyboard access, visible focus, sufficient contrast, descriptive labels, and reduced-motion support.
6. Reusable implementation: shared primitives belong in components/ui; storefront shell belongs in components/layout; page-specific composition belongs in features.
7. Data separation: product content and category metadata must not be embedded repeatedly in JSX.

## Approved design tokens
- Brand accent: #FF5A00.
- Accessible orange for text and high-contrast CTA treatment: #C2410C.
- Charcoal: #141416.
- White: #FFFFFF.
- Soft gray: #F5F5F7.
- Secondary text: #52525B.
- Success: #166534; warning: #92400E; error: #BA1A1A.
- Display/headline font: Plus Jakarta Sans.
- Vietnamese body/UI font: Be Vietnam Pro.
- Technical specs, SKU and tabular numeric treatment: JetBrains Mono.
- Desktop content max width: 1320px; desktop grid: 12 columns; desktop gutter: 24px.
- Mobile page margin: 16px; tablet breakpoint: 768px; mobile reference width: 390px.
- Spacing base: 4px; common section rhythm: 64px.
- Shape language: mostly 4px–8px corners; pills reserved for compact status/discount tags.
- Motion: 150ms state changes and 220ms surface entrance; respect prefers-reduced-motion.

## Engineering constraints
- Next.js App Router, React, TypeScript, and Tailwind CSS are the frontend foundation.
- Keep the existing backend, API contracts, authentication, and deployment configuration untouched during the Homepage phase.
- Do not introduce a new state-management or UI dependency without a demonstrated need.
- Do not fabricate live inventory, prices, ratings, or guarantees. Any illustrative product data must be clearly treated as mock/demo content until connected to the backend.
- Do not use CSS-drawn laptop illustrations as substitutes for product photography.
- Do not copy old MacbookSG branding or old category assumptions into MINOVA.

## Definition of done
- The page follows the approved visual reference and design tokens.
- Components are reusable and typed.
- Desktop, tablet, and mobile layouts are addressed.
- Interactive controls have meaningful behavior or are explicitly presented as non-interactive placeholders.
- Lint, typecheck, and production build are run and their results reported accurately.
