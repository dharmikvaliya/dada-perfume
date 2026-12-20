## Current demo

Use **START-PROJECT.bat** from the project folder, then visit [the local shop](http://localhost:5173). If it is already running the launcher opens the current store. The old Open-on-Desktop.cmd and root dist are legacy files. React builds to client/dist and needs the Express API.

Five products have provisional 60 ml and 100 ml prices. Imagination remains an enquiry until the owner confirms the sixth listing. The extra three cards use the Dada wordmark pending real photos. All product availability requires confirmation.

Use the admin Products tab to set actual stock by size before recording orders. Orders require positive prices and known stock. Cancellation before dispatch restores stock. MongoDB order writes need transaction support. Use a replica set or Atlas in staging. Never seed over a populated local store.

Tests use isolated temporary storage. Set DEMO_DATA_DIR for a separate local trial with its own users and catalogue. Keep private demo data outside public assets.

# DADA PERFUME — Luxury Fragrance E-Commerce & WhatsApp Ordering Platform

**Client:** DADA PERFUME (Ashish Dhola — Surat, Gujarat, India)  
**Agency:** AXTREVA TECHNOLOGIES (https://axtreva.vercel.app/)  
**Developer:** Dharmik Valiya  

---

## Quick Start (Windows / Demo Mode)

1. Double-click **`START-PROJECT.bat`** (or run in terminal):
   ```bash
   npm install
   npm run dev
   ```
2. Open in browser:
   - **Storefront:** `http://localhost:5173`
   - **Backend Health:** `http://localhost:5000/api/health`
   - **Admin Portal:** `http://localhost:5173/admin`

### Create Local Admin Account
```bash
npm run create-admin
```
*(Or pass flags: `npm run create-admin -- --email admin@dadaperfume.in --name "Ashish Dhola" --password "YourPassword"`)*

---

## Available Scripts

- `npm run dev` — Starts Express API (`:5000`) and Vite React client (`:5173`) concurrently
- `npm run build` — Compiles TypeScript server and production Vite bundle
- `npm run start` — Starts compiled production API server
- `npm run seed` — Resets demo store (`APP_MODE=demo`) or MongoDB (`APP_MODE=production`) idempotently
- `npm run create-admin` — Creates/updates an administrator account
- `npm run test` — Runs Vitest unit & API integration tests
- `npm run lint` — Runs TypeScript type-checking across server and client

---

## Documentation Index
- [Project Architecture](docs/PROJECT_ARCHITECTURE.md)
- [Client Research](docs/CLIENT_RESEARCH.md)
- [Asset Sources](docs/ASSET_SOURCES.md)
- [Missing Client Information](docs/MISSING_CLIENT_INFORMATION.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Admin Guide](docs/ADMIN_GUIDE.md)
- [Product Update Guide](docs/PRODUCT_UPDATE_GUIDE.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Demo to Production Guide](docs/DEMO_TO_PRODUCTION.md)
- [SEO Report](docs/SEO_REPORT.md)
- [Test Report](docs/TEST_REPORT.md)
- [Performance Report](docs/PERFORMANCE_REPORT.md)
