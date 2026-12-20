# Product Update Guide — DADA PERFUME

## Adding or Updating a Perfume
1. Sign in at `/admin`.
2. Open the **Products** tab.
3. Fill in Name, Slug (URL-friendly, e.g. `royal-oud`), Short Description, Bottle Size (`ml`), INR Price (leave blank if "Price on Request"), and Stock.
4. Upload a clean bottle photo (JPEG, PNG, WebP, or AVIF up to 5 MB).
5. Click **Create Product**. The fragrance immediately appears in `/collection` and `/products/:slug`.

## Replacing Concept Images
Upload the client-approved studio photo via `/admin` -> **Products**, or replace the image file in `client/public/assets/products/<slug>/`.
