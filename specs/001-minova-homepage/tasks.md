# Tasks: MINOVA Homepage

Tasks are ordered. Complete and verify each group before moving to the next.

## Phase 0 — Repository reconnaissance
- [ ] T001 Inspect existing app layout, header, footer, UI primitives, routes, and aliases.
- [ ] T002 Identify existing product/API types and current image asset conventions without changing backend contracts.
- [ ] T003 Record reusable components and files that must be updated rather than duplicated.

## Phase 1 — Design system
- [ ] T004 Replace legacy CSS variables with approved MINOVA color/surface/border tokens.
- [ ] T005 Configure Plus Jakarta Sans, Be Vietnam Pro, and JetBrains Mono with Vietnamese glyph coverage.
- [ ] T006 Align Tailwind theme colors, font families, max-width, spacing, radii, and shadows to the design system.
- [ ] T007 Add reusable container/section-heading/icon-button primitives only if equivalent components do not already exist.
- [ ] T008 Verify focus-visible, selection, tabular numerals, and reduced-motion behavior.

## Phase 2 — Storefront chrome
- [ ] T009 Implement announcement bar with shipping, warranty, and support messages.
- [ ] T010 Rebuild desktop header with MINOVA branding, navigation, search, account, and cart controls.
- [ ] T011 Implement accessible mobile navigation open/close behavior.
- [ ] T012 Update footer and shared layout branding; remove all MacbookSG references from rendered chrome.
- [ ] T013 Update page metadata and document title to MINOVA.

## Phase 3 — Homepage content
- [ ] T014 Implement responsive HeroBanner matching the approved reference composition.
- [ ] T015 Select and add a real hero product image asset; do not use a CSS laptop drawing.
- [ ] T016 Implement typed category metadata for MacBook, Laptop Windows, Màn hình, and Phụ kiện.
- [ ] T017 Implement responsive CategorySection and category card visuals.
- [ ] T018 Define typed featured-product demo fixtures and clearly mark them as non-live.
- [ ] T019 Implement reusable ProductCard with image, specs, rating, price, stock, cart, and favorite affordances.
- [ ] T020 Add VND currency formatting and tabular-number treatment.
- [ ] T021 Implement FeaturedProducts section and responsive grid.
- [ ] T022 Implement ConsultationBanner.
- [ ] T023 Implement TrustSection with editable copy and launch-time policy confirmation note.

## Phase 4 — Integration and quality
- [ ] T024 Compose all homepage sections in the approved order.
- [ ] T025 Verify navigation/search/cart/favorite actions; remove dead links and misleading success states.
- [ ] T026 Check responsive layouts at 390px, 768px, 1024px, and wide desktop.
- [ ] T027 Check keyboard navigation, accessible names, focus states, and reduced motion.
- [ ] T028 Search rendered code/content for leftover MacbookSG branding and obsolete iPhone/iPad category assumptions.
- [ ] T029 Run `npm run lint`, `npm run typecheck`, and `npm run build`; fix failures.
- [ ] T030 Summarize completed work, remaining asset/business confirmations, and validation results.

## Dependency notes
- T004–T008 establish tokens before visual components.
- T009–T013 establish the shared shell before page composition.
- T016–T020 establish reusable data and product UI before T021.
- T024–T030 are integration and acceptance tasks.
- T015 depends on an actual approved image asset being available; if unavailable, use an explicitly temporary placeholder and keep the task open.
