# Performance Report — DADA PERFUME

## Observed Production Build Metrics (`vite build`)
- `dist/index.html`: `2.19 kB` (gzip `1.02 kB`)
- `dist/assets/index-*.css`: `38.96 kB` (gzip `7.70 kB`)
- Route-level code splitting active for all pages (`HomePage`, `CollectionPage`, `ProductDetailPage`, `QuizPage`, `StoryPage`, `VisitUsPage`, `ContactPage`, `AdminPage`)
- Vendor chunking active (`vendor`, `motion`, `i18n`)

## Optimization Practices Applied
- Lazy-loaded routes via `React.lazy` + `Suspense`
- `loading="lazy"` on below-the-fold product and gallery imagery
- `prefers-reduced-motion` CSS media query respected
- Compressed studio photography and preserved WebP gallery assets
