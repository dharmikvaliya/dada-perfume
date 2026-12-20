export interface ProductVariant {
  id: string;
  sizeMl: number;
  label: string;
  sku: string;
  pricePaise: number | null;
  mrpPaise: number | null;
  stock: number;
  stockKnown?: boolean;
  isAvailable: boolean;
  verificationStatus: 'verified' | 'provisional';
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  shortDescriptionGu?: string;
  shortDescriptionHi?: string;
  detailedDescription?: string;
  detailedDescriptionGu?: string;
  detailedDescriptionHi?: string;
  primaryImage: string;
  gallery: string[];
  fragranceFamily?: string;
  concentration?: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  notesConfirmed: boolean;
  occasion: string[];
  season: string[];
  genderPreference?: 'Unisex' | 'Masculine' | 'Feminine';
  intensity?: 'Light' | 'Balanced' | 'Strong';
  longevity?: string;
  projection?: string;
  packagingDetails?: string;
  variants: ProductVariant[];
  isFeatured: boolean;
  isBestseller: boolean;
  isPublished: boolean;
  isArchived: boolean;
  verificationStatus: 'verified' | 'provisional' | 'concept';
  isConceptImage: boolean;
}

export interface StoreBranch {
  _id: string;
  name: string;
  branchName: string;
  branchNameGu?: string;
  address: string;
  addressGu?: string;
  phone: string;
  whatsapp: string;
  mapsUrl: string;
  hours: string;
  hoursGu?: string;
  image?: string;
  isPrimary: boolean;
}

export interface GalleryItem {
  _id: string;
  title: string;
  titleGu?: string;
  caption?: string;
  imageUrl: string;
  instagramUrl: string;
  handle: string;
  mediaType: 'image' | 'reel';
  isConceptOrPrivatePreview: boolean;
}

export interface ReviewItem {
  _id: string;
  customerName: string;
  productName: string;
  reviewText: string;
  rating: number;
  reviewDate: string;
  source: 'in_store' | 'whatsapp' | 'instagram';
  isApproved: boolean;
  isVerifiedPurchase: boolean;
  imageUrl?: string;
}

export interface WebsiteSettings {
  brandName: string;
  whatsappNumber: string;
  secondaryPhone: string;
  instagramHandle: string;
  instagramUrl: string;
  showAxtrevaCredit: boolean;
  allowPublicIndexing: boolean;
  onlinePaymentsEnabled: boolean;
  announcementText?: string;
  announcementTextGu?: string;
}

export interface Banner {
  _id: string;
  key: string;
  headline: string;
  headlineGu?: string;
  headlineHi?: string;
  subheadline: string;
  subheadlineGu?: string;
  subheadlineHi?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  ctaLabel: string;
  ctaLink: string;
}

export interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  nameGu?: string;
  nameHi?: string;
}

export type AppLanguage = 'en' | 'gu' | 'hi';
