# Deployment Guide — DADA PERFUME

## 1. MongoDB Atlas Setup
1. Create a free/shared cluster at MongoDB Atlas.
2. Create a database user and copy the `MONGODB_URI` connection string.

## 2. Cloudinary Setup
1. Create a Cloudinary account and copy `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.

## 3. Backend Deployment (Render)
- Root Directory: `server` (or monorepo root with workspace build)
- Build Command: `npm install && npm run build --workspace=server`
- Start Command: `npm run start --workspace=server`
- Environment Variables:
  - `APP_MODE=production`
  - `NODE_ENV=production`
  - `MONGODB_URI=<your-atlas-uri>`
  - `JWT_SECRET=<32+-char-random-secret>`
  - `CLIENT_URL=https://your-vercel-domain.vercel.app`
  - `COOKIE_SECURE=true`
  - `CLOUDINARY_*` keys
- Run `npm run seed` and `npm run create-admin` once against production.

## 4. Frontend Deployment (Vercel)
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables:
  - `VITE_APP_MODE=production`
  - `VITE_API_URL=https://your-render-backend.onrender.com/api`
