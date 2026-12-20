# Test Report — DADA PERFUME

**Date:** 2026-12-20  
**Mode:** Demo Mode (`APP_MODE=demo`)  

## Automated Test Results
- **Server (`vitest run` — `server/src/app.test.ts`):** **7 / 7 passed**
  - `GET /api/health` returns `demo` mode and `payment.enabled = false`
  - `GET /api/products` returns `ad-special`, `dubai-night`, `imagination`
  - `GET /api/products/ad-special` returns AD Special details
  - `GET /api/stores` returns Mota Varachha and Katargam branches
  - `POST /api/enquiries` validates bad payloads (400) and persists valid enquiries (201)
  - `POST /api/fragrance-recommendations` returns honest consultation fallback when notes are unconfirmed
  - `GET /api/admin/dashboard` rejects unauthenticated requests (401)
- **Client (`vitest run` — `client/src/utils/whatsapp.test.ts`):** **3 / 3 passed**
  - `formatPaiseToINR` returns `null` for `null` and `0` (never displays `₹0`)
  - `buildBagWhatsAppUrl` generates properly encoded Gujarati (`જય કષ્ટભંજન દેવ`), English, and Hindi URLs with optional PIN code

## TypeScript & Production Build
- `npm run lint` (`tsc --noEmit` on server & client): **Passed (0 errors)**
- `npm run build` (`tsc -p tsconfig.json` + `tsc -b && vite build`): **Passed**
