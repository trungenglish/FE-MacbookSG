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
- Do not rename legacy files mechanically; migrate their behavior and types into the Next.js App Router before removing them.

## Structure
- `src/app`: routes, layouts and global styles
- `src/components/ui`: reusable design-system primitives
- `src/components/layout`: shared storefront chrome
- `src/features`: domain modules (products, cart, auth, checkout)
- `src/lib`: utilities, API clients and constants

## Design direction
MINOVA uses a premium technology-store direction with an orange accent and a balanced commercial hierarchy: product discovery, needs-based guidance, clear product information and comparison come first, while promotions and purchase actions remain visible but secondary.

## Migration boundary
The legacy Vite implementation remains in the repository temporarily as a reference archive. It still contains JavaScript/JSX files and is not part of the active Next.js application. The active Next.js application lives under `src/app`, `src/components`, `src/features` and `src/lib`, and must use TypeScript only. Migrate any required legacy behavior into typed Next.js modules before deleting the old implementation. Backend endpoints and authentication contracts remain unchanged.
