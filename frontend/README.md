# Pori frontend (tembea-254)

React + TypeScript + Vite frontend for Pori, implementing the "Savannah
Organic Modern" design spec.

## Stack

- **Vite 6** + **React 19** + TypeScript
- **Tailwind v4** (CSS-based config — all tokens live in `src/styles.css`, no `tailwind.config.js`)
- **TanStack Router** (code-based route tree in `src/router.tsx`, not file-based codegen)
- **Radix primitives** wrapped in `src/components/ui.tsx` (shadcn-style, but hand-rolled — no CLI-generated files to fight with)
- **react-leaflet 5** + OpenStreetMap tiles for the destination map
- **zod** for the Submit Gem wizard's per-step validation
- **sonner** for toasts

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # tsc -b && vite build -> dist/
npm run typecheck   # tsc -b --noEmit, no output
```

Both `npm run build` and `npm run typecheck` are already verified clean.

## Structure

```
src/
  styles.css              Design tokens (@theme block) — colors, type, radius
  main.tsx                Entry point
  router.tsx               Route tree (code-based, avoids the router codegen plugin)
  lib/
    types.ts               Domain types mirroring internal/database/models
    mock-data.ts            47 counties + categories + activities + sample gems
    utils.ts                cn(), formatKES(), formatDistance()
  components/
    ui.tsx                  Button, Input, Card, Badge, Select, Checkbox, Slider, Dialog, Sheet...
    layout.tsx               Nav + Footer
    DestinationCard.tsx       Card used on Home/Explore + CategoryChip
    WordCountTextarea.tsx     Named component from the spec (Submit Gem "Story" step)
  routes/
    Root.tsx                 Root shell, 404 page, route error boundary
    AppLayout.tsx             Nav/Footer wrapper for the main app pages
    AuthLayout.tsx             Split-screen wrapper for /auth/*
    Home.tsx, Explore.tsx, DestinationDetail.tsx, SubmitGem.tsx, About.tsx
    auth/Login.tsx, auth/Register.tsx
```

## What's mocked right now

`src/lib/mock-data.ts` stands in for the Go API — 47 counties (matching the
seeded migration), 8 categories, 8 activities, and 6 fully-populated sample
gems so every section of every page (reviews, gallery, safety warnings, plan
card, etc.) has real content to render against.

**Not yet wired to the backend:**
- `Explore` filters and `Home` search run entirely against `GEMS` in memory.
- `Login` / `Register` fake a network delay with `setTimeout` — swap for real
  calls to `internal/auth` once that package exists.
- `SubmitGem`'s final step just clears the draft and shows the success
  screen — swap for a POST to `internal/gems` (multipart, since it includes
  photos) once ready. The image-upload security handling you flagged
  (polyglot/SVG injection mitigation, decode-then-re-encode) belongs on the
  backend side of that endpoint, not here — the frontend uploader currently
  only tracks filenames client-side.
- `SubmitGem` draft autosave uses `localStorage` (per spec) — fine as-is,
  no backend needed for that part.

When the API is ready, the cleanest seam is to replace the imports from
`@/lib/mock-data` with real `fetch` calls (or a small typed client) that
return the same `Gem`/`County`/`Category` shapes from `@/lib/types` — pages
shouldn't need to change beyond that.

## Notes

- `npm run build` currently warns about a >500kB main chunk (Leaflet + Radix
  + everything in one bundle). Not an error — worth revisiting with
  route-level `React.lazy()` once there's more than 5 routes, but not worth
  the complexity yet.
- Dark mode tokens are intentionally not defined — spec says light-only.
- Fonts (Fraunces, Plus Jakarta Sans) load via `<link>` in `index.html`, not
  `@import`, per the Tailwind v4 rule already in your notes.
