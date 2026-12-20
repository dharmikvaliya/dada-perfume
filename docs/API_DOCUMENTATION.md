# API Documentation — DADA PERFUME

Base URL: `/api`

## Public Endpoints
- `GET /api/health` — Returns `{ success, mode, timestamp, payment }`
- `GET /api/products?search=&family=&featured=` — Lists published, non-archived fragrances
- `GET /api/products/:slug` — Returns single fragrance details
- `GET /api/categories` — Lists active fragrance categories
- `GET /api/stores` — Lists Mota Varachha & Katargam branches
- `GET /api/reviews` — Lists approved genuine customer reviews only
- `GET /api/gallery` — Lists published Instagram gallery items
- `GET /api/settings` — Returns public website settings and active banners
- `POST /api/enquiries` — Rate-limited, Zod-validated customer enquiry submission
- `POST /api/fragrance-recommendations` — Deterministic quiz recommendation engine

## Admin Endpoints (HTTP-Only Cookie Auth Required)
- `POST /api/admin/login` — Authenticates admin and sets `dp_admin_token` cookie
- `POST /api/admin/logout` — Clears auth cookie
- `GET /api/admin/me` — Returns current authenticated admin
- `GET /api/admin/dashboard` — Real stored inventory, enquiry, order, and paid revenue metrics
- `GET / POST /api/admin/products` & `PATCH / DELETE /api/admin/products/:id`
- `POST /api/admin/uploads` — Image upload (local `/uploads` in demo, Cloudinary in production)
- `GET /api/admin/enquiries` & `PATCH /api/admin/enquiries/:id`
- `GET / POST /api/admin/orders` & `PATCH /api/admin/orders/:id`
- `GET / POST /api/admin/reviews` & `PATCH /api/admin/reviews/:id/approve`
- `PATCH /api/admin/settings`
