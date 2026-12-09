# PORTAL Demo v1 · פורטל

Hebrew RTL customer demo for the **PORTAL** white-label supermarket platform.

**Tagline:** סופר אחד · אינסוף חנויות

## Quick start

```bash
cd portal
npm install
npm run dev
```

Open **http://localhost:5173/** (in dev the base is `/`; production build uses `/portal/`).

```bash
npm run build
npm run preview
```

## Flow

1. **Chain picker** — שוק הגפן, כחולים מרקט, סל הזהב (theme color + price factor)
2. Optional delivery address (mock)
3. **3D bird's-eye store map** — six departments, click to enter
4. **3D department aisle** — shelves, fridge lighting, product image planes
5. Product glass panel + shared cart (Zustand)
6. **2D shop** — grid, search, categories, promo, sidebar cart (same cart)
7. Mock checkout → «ההזמנה נקלטה»

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Three.js via `@react-three/fiber` + `@react-three/drei`
- Zustand for cart + navigation state

## Repo layout

This app lives in `portal/` and does **not** replace the existing bagel site at the repository root.

## Deploy

Build output is `portal/dist`. Recommended: **Vercel project** with root directory `portal` (includes `portal/vercel.json` SPA rewrites).

`vite.config.ts` sets `base: '/portal/'` for subpath hosting on the main site if needed.