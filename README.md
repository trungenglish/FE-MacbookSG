# MacbookSG — Next.js rebuild

New storefront foundation using Next.js App Router, React, TypeScript and Tailwind CSS.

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

## Structure
- `src/app`: routes, layouts and global styles
- `src/components/ui`: reusable design-system primitives
- `src/components/layout`: shared storefront chrome
- `src/features`: domain modules (products, cart, auth, checkout)
- `src/lib`: utilities, API clients and constants
- `src/stores`: client state

## Design direction
Hybrid light/dark storefront with an orange accent and a balanced commercial hierarchy: product discovery, needs-based guidance, clear product information and comparison come first, while promotions and purchase actions remain visible but secondary. This is an original MacbookSG visual direction, not a reproduction of Apple's website.

## Migration
The legacy Vite source is retained temporarily for reference while features are migrated. The Next.js App Router is the new application entry point. Backend endpoints and authentication contracts are not changed in this scaffold.
