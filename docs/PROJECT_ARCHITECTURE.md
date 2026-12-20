# Project Architecture — DADA PERFUME

## Monorepo Structure
- `client/` — React 19 + Vite + TypeScript + Tailwind CSS v4 + Zustand + TanStack Query + React i18next (`en`, `gu`, `hi`) + Motion
- `server/` — Node.js + Express + TypeScript + Mongoose + Zod + Helmet + Rate Limiting + Multer + Cloudinary-ready upload pipeline
- `backup/demo-v1/` — Safe backup of the original static HTML demo
- `docs/` — Client research, schemas, API docs, admin & deployment guides

## Dual-Mode Architecture
- **Demo Mode (`APP_MODE=demo`):** Runs completely locally with JSON persistence (`server/data/demo-store.json` & `server/data/admin-users.json`) without requiring MongoDB Atlas or Cloudinary.
- **Production Mode (`APP_MODE=production`):** Requires `MONGODB_URI` and a 32+ char `JWT_SECRET`; refuses to silently fall back to demo data.
