# Database Schema — DADA PERFUME

Defined in `server/src/models/index.ts` using Mongoose:

1. **AdminUser** — `email` (unique), `name`, `passwordHash` (bcrypt), `role`, `isActive`, `lastLoginAt`
2. **Product** — `name`, `slug` (unique), multilingual descriptions, `primaryImage`, `gallery`, `fragranceFamily`, `topNotes`, `heartNotes`, `baseNotes`, `notesConfirmed`, embedded `variants` (`ProductVariant`), `isFeatured`, `isPublished`, `isArchived`, `verificationStatus`, `isConceptImage`
3. **Category** — `name`, `slug` (unique), `nameGu`, `nameHi`, `sortOrder`, `isActive`
4. **Enquiry** — `name`, `phone`, `enquiryType`, `preferredFragrance`, `pinCode`, `message`, `source`, `status`
5. **Order** — `orderNumber` (unique), `customerName`, `customerPhone`, `items` (with historical `unitPricePaise` and `lineTotalPaise` in integer paise), `subtotalPaise`, `deliveryChargePaise`, `totalPaise`, `status`, `paymentStatus`, `paymentMethod`, `statusHistory`
6. **Review** — `customerName`, `productName`, `reviewText`, `rating`, `reviewDate`, `source`, `isApproved`, `isVerifiedPurchase`
7. **Store** — `name`, `branchName`, `address`, `phone`, `whatsapp`, `mapsUrl`, `hours`, `isPrimary`
8. **GalleryItem** — `title`, `imageUrl`, `instagramUrl`, `handle`, `mediaType`, `isPublished`, `sortOrder`
9. **WebsiteSettings** — `brandName`, `whatsappNumber`, `secondaryPhone`, `instagramHandle`, `showAxtrevaCredit`, `allowPublicIndexing`, `onlinePaymentsEnabled`
10. **Banner** — `key` (unique), multilingual `headline`/`subheadline`, `imageUrl`, `ctaLabel`, `ctaLink`
11. **InventoryMovement** — `productId`, `variantId`, `delta`, `reason`, `note`
12. **ProductVariant** — Embedded in `Product.variants` (`sizeMl`, `label`, `sku`, `pricePaise`, `mrpPaise`, `stock`, `isAvailable`, `verificationStatus`)
