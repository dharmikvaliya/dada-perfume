# Demo to Production Migration Guide — DADA PERFUME

1. **Collect Missing Client Info:** Complete all items in [MISSING_CLIENT_INFORMATION.md](MISSING_CLIENT_INFORMATION.md) (confirmed INR prices, bottle sizes, fragrance notes, studio photos, official logo, and map pins).
2. **Switch Environment Mode:** Set `APP_MODE=production` and `VITE_APP_MODE=production`.
3. **Connect Services:** Provide `MONGODB_URI`, `JWT_SECRET`, and `CLOUDINARY_*` credentials in your hosting environment.
4. **Seed & Create Admin:** Run `npm run seed` and `npm run create-admin` against your production MongoDB.
5. **Enable Public Indexing:** Only after client launch approval, update `client/index.html` and `client/public/robots.txt` to allow search engine indexing.
