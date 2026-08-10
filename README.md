# Core AI Advisers

Marketing site for Core AI Advisers, built with Next.js.

## Stack

- **Next.js 16** (App Router) — React Server Components + SSR/SSG
- **React 19** with **TypeScript**
- **Tailwind CSS v4** with shadcn/ui components
- **Turbopack** for dev and production builds

## Getting started

Requires Node.js 20.9+.

```sh
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check without emitting |
| `npm run format` | Format with Prettier |

## Project structure

```
src/
  app/           App Router routes and boundaries
    layout.tsx     root layout (fonts, metadata, providers)
    page.tsx       home page (server component)
    providers.tsx  client providers (React Query)
    error.tsx      route error boundary
    global-error.tsx  root-layout error boundary
    not-found.tsx  404 page
    globals.css    Tailwind entry point
  components/
    site/        site-specific components (Header, Footer, AuditForm)
    ui/          shadcn/ui primitives
  lib/           utilities
  assets/        images imported via next/image
  hooks/         React hooks
public/          static files served at the root
```

## Notes

- Components under `src/components/ui/` are vendored shadcn/ui primitives.
  Those relying on Radix, React hooks, or other client-only libraries carry a
  `"use client"` directive; purely presentational ones stay server components.
- `package.json` pins a `browserslist` matching Tailwind CSS v4's baseline
  (Chrome/Edge 111+, Firefox 128+, Safari 16.4+). Without it, Next's CSS
  pipeline downlevels the design system's `oklch()` colors to sRGB hex.
- The footer copyright year is evaluated when the page is prerendered, so it
  updates on each deploy rather than at runtime.
