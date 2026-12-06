# MINOVA — Next.js storefront

The active storefront uses Next.js App Router, React, TypeScript and Tailwind CSS.

## Requirements
- Node.js 20.9+
- npm 10+ recommended

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Checks
```bash
npm run lint
npm run typecheck
npm run build
```

## TypeScript conventions
- React components and files containing JSX use `.tsx`.
- Type-only/data/utility modules use `.ts`.
- Styles remain `.css`.
- JavaScript is disabled in the TypeScript compiler configuration (`allowJs: false`).

## Structure
- `src/app`: routes, layouts and global styles
- `src/components/ui`: reusable design-system primitives
- `src/components/layout`: shared storefront chrome
- `src/features`: domain modules
- `src/lib`: utilities, API clients and constants

## Design direction
MINOVA uses a premium technology-store direction with an orange accent and a balanced commercial hierarchy: product discovery, needs-based guidance, clear product information and comparison come first, while promotions and purchase actions remain visible but secondary.

## Legacy frontend migration
The old Vite/React implementation has been renamed from `.jsx` to `.tsx` and from `.js` to `.ts` under `src/`. These files are retained as a migration archive because they still depend on the old React Router/Vite runtime and have not yet been ported into Next.js App Router. The current TypeScript check intentionally targets the active Next.js application only; it does not claim that the archived legacy screens are type-clean or runnable under Next.js. Port required behavior into typed Next.js modules before removing the archive. Backend endpoints and authentication contracts remain unchanged.
