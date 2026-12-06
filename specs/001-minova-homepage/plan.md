# Implementation Plan: MINOVA Homepage

## Technical context
- Existing app: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS.
- Existing homepage: `src/app/page.tsx`; currently contains legacy MacbookSG copy, an outdated Apple-only category set, and a CSS-created laptop visual.
- Existing shared UI primitives: `src/components/ui` (reuse after inspecting each component).
- Existing layout shell: `src/components/layout` (inspect header/footer before replacing).
- Existing global tokens are currently inconsistent with the approved MINOVA system and need to be normalized.
- Backend/API is explicitly out of scope.

## Proposed file structure
```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    layout/
      AnnouncementBar.tsx
      Header.tsx
      MainNavigation.tsx
      Footer.tsx
    ui/
      Button.tsx
      IconButton.tsx
      SectionHeading.tsx
      Container.tsx
      Badge.tsx
  features/
    home/
      components/
        HeroBanner.tsx
        CategorySection.tsx
        FeaturedProducts.tsx
        ProductCard.tsx
        ConsultationBanner.tsx
        TrustSection.tsx
      data/
        categories.ts
        featured-products.ts
      types/
        home.ts
  lib/
    format-currency.ts
    utils.ts
```

Adapt names and locations to existing conventions after inspecting current files; do not create duplicate primitives if equivalent components already exist.

## Implementation sequence
1. Inspect current layout, header, footer, and UI primitives; map existing components to the target structure.
2. Normalize design tokens in Tailwind and global CSS. Configure the three approved font families and tabular-number utilities.
3. Update metadata and brand identity from MacbookSG to MINOVA.
4. Implement announcement bar and responsive header/navigation.
5. Implement hero using an approved/available image asset; establish an asset source rather than drawing a laptop in CSS.
6. Implement category data and category shortcut cards.
7. Implement typed product fixtures and reusable ProductCard; make the demo-data status explicit in code and avoid claiming live data.
8. Implement featured product grid and currency formatting utility.
9. Implement consultation banner and trust-benefit strip.
10. Review and adapt footer; remove legacy identity and unverified contact/legal data.
11. Compose the page in the specified order and verify responsive behavior.
12. Run lint, typecheck, and production build; fix issues and report exact outcomes.

## Architecture decisions
- Server Components by default. Add Client Components only for interactions requiring local state (mobile navigation, search interaction, local favorite/cart demo behavior).
- Keep page composition in `app/page.tsx`; keep page-specific UI in `features/home/components`.
- Keep shared visual primitives in `components/ui`.
- Keep storefront-wide chrome in `components/layout`.
- Use typed data modules for categories and featured products.
- Avoid new dependencies unless current packages cannot satisfy a requirement.
- Prefer semantic HTML and lucide-react icons already installed.
- Use Next Image for local/remote imagery; configure remote hosts only when an actual image source is selected.
- Do not wire fake product fixtures into the real backend service layer.

## Risks and mitigations
- **Product imagery unavailable:** do not invent production asset paths; identify suitable user-provided/approved assets or use clearly temporary placeholders and document replacement.
- **Unknown route availability:** inspect existing routes before wiring category/search/cart links.
- **Legacy shared chrome:** inspect before modifying to avoid breaking other routes.
- **Unverified commercial claims:** keep claims editable and flag them for business confirmation before launch.
- **Build not yet verified:** no completion claim until commands have been run in a real project environment.
