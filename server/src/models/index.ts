import mongoose, { Schema, type Document } from 'mongoose';

/* 1. AdminUser */
export interface IAdminUser extends Document {
  email: string;
  name: string;
  passwordHash: string;
  role: 'owner' | 'manager';
  isActive: boolean;
  lastLoginAt?: Date;
}
const AdminUserSchema = new Schema<IAdminUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['owner', 'manager'], default: 'owner' },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

/* 2. Category */
export interface ICategory extends Document {
  name: string;
  slug: string;
  nameGu?: string;
  nameHi?: string;
  description?: string;
  image?: string;
  isActive: boolean;
  sortOrder: number;
}
const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    nameGu: String,
    nameHi: String,
    description: String,
    image: String,
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* 3. ProductVariant (embedded & standalone reference) */
export interface IProductVariant {
  id: string;
  sizeMl: number;
  label: string;
  sku: string;
  pricePaise: number | null;
  mrpPaise: number | null;
  stockKnown?: boolean;
  stock: number;
  isAvailable: boolean;
  verificationStatus: 'verified' | 'provisional';
}
const ProductVariantSchema = new Schema<IProductVariant>(
  {
    id: { type: String, required: true },
    sizeMl: { type: Number, required: true },
    label: { type: String, default: "" },
    sku: { type: String, required: true },
    pricePaise: { type: Number, default: null },
    mrpPaise: { type: Number, default: null },
    stockKnown: Boolean,
    stock: { type: Number, default: 0, min: 0 },
    isAvailable: { type: Boolean, default: true },
    verificationStatus: { type: String, enum: ['verified', 'provisional'], default: 'provisional' },
  },
  { _id: false }
);

/* 4. Product */
export interface IProduct extends Document {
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
  variants: IProductVariant[];
  isFeatured: boolean;
  isBestseller: boolean;
  isPublished: boolean;
  isArchived: boolean;
  verificationStatus: 'verified' | 'provisional' | 'concept';
  isConceptImage: boolean;
}
const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true },
    shortDescriptionGu: String,
    shortDescriptionHi: String,
    detailedDescription: String,
    detailedDescriptionGu: String,
    detailedDescriptionHi: String,
    primaryImage: { type: String, required: true },
    gallery: { type: [String], default: [] },
    fragranceFamily: String,
    concentration: String,
    topNotes: { type: [String], default: [] },
    heartNotes: { type: [String], default: [] },
    baseNotes: { type: [String], default: [] },
    notesConfirmed: { type: Boolean, default: false },
    occasion: { type: [String], default: [] },
    season: { type: [String], default: [] },
    genderPreference: { type: String, enum: ['Unisex', 'Masculine', 'Feminine'], default: 'Unisex' },
    intensity: { type: String, enum: ['Light', 'Balanced', 'Strong'] },
    longevity: String,
    projection: String,
    packagingDetails: String,
    variants: { type: [ProductVariantSchema], default: [] },
    isFeatured: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    isArchived: { type: Boolean, default: false },
    verificationStatus: { type: String, enum: ['verified', 'provisional', 'concept'], default: 'provisional' },
    isConceptImage: { type: Boolean, default: true },
  },
  { timestamps: true }
);
ProductSchema.index({ name: 'text', shortDescription: 'text', fragranceFamily: 'text' });

/* 5. Enquiry */
export interface IEnquiry extends Document {
  name: string;
  phone: string;
  enquiryType: 'product' | 'courier' | 'wholesale' | 'gift' | 'general';
  preferredFragrance?: string;
  pinCode?: string;
  message: string;
  source: 'contact_form' | 'whatsapp_bag' | 'quiz';
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  adminNotes?: string;
}
const EnquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    enquiryType: { type: String, enum: ['product', 'courier', 'wholesale', 'gift', 'general'], default: 'general' },
    preferredFragrance: String,
    pinCode: String,
    message: { type: String, required: true },
    source: { type: String, enum: ['contact_form', 'whatsapp_bag', 'quiz'], default: 'contact_form' },
    status: { type: String, enum: ['new', 'contacted', 'resolved', 'archived'], default: 'new' },
    adminNotes: String,
  },
  { timestamps: true }
);

/* 6. Order (Integer Paise & Historical Snapshots) */
export interface IOrderItem {
  productId: string;
  productName: string;
  variantId?: string;
  variantLabel: string;
  quantity: number;
  unitPricePaise: number;
  lineTotalPaise: number;
}
export interface IOrder extends Document {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  pinCode?: string;
  shippingAddress?: string;
  items: IOrderItem[];
  subtotalPaise: number;
  deliveryChargePaise: number;
  totalPaise: number;
  status: 'Enquiry' | 'Pending confirmation' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  paymentMethod: 'whatsapp_manual' | 'upi' | 'cod' | 'razorpay';
  statusHistory: Array<{ status: string; note?: string; changedAt: Date }>;
  notes?: string;
}
const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: true, trim: true },
    customerPhone: { type: String, required: true, trim: true },
    pinCode: String,
    shippingAddress: String,
    items: [
      {
        productId: { type: String, required: true },
        productName: { type: String, required: true },
        variantId: String,
        variantLabel: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        unitPricePaise: { type: Number, required: true, min: 0 },
        lineTotalPaise: { type: Number, required: true, min: 0 },
      },
    ],
    subtotalPaise: { type: Number, required: true, min: 0 },
    deliveryChargePaise: { type: Number, default: 0, min: 0 },
    totalPaise: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['Enquiry', 'Pending confirmation', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned'],
      default: 'Pending confirmation',
    },
    paymentStatus: { type: String, enum: ['unpaid', 'paid', 'refunded'], default: 'unpaid' },
    paymentMethod: { type: String, enum: ['whatsapp_manual', 'upi', 'cod', 'razorpay'], default: 'whatsapp_manual' },
    statusHistory: [{ status: String, note: String, changedAt: { type: Date, default: Date.now } }],
    notes: String,
  },
  { timestamps: true }
);

/* 7. Review */
export interface IReview extends Document {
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
const ReviewSchema = new Schema<IReview>(
  {
    customerName: { type: String, required: true, trim: true },
    productName: { type: String, required: true },
    reviewText: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewDate: { type: String, required: true },
    source: { type: String, enum: ['in_store', 'whatsapp', 'instagram'], default: 'whatsapp' },
    isApproved: { type: Boolean, default: false },
    isVerifiedPurchase: { type: Boolean, default: false },
    imageUrl: String,
  },
  { timestamps: true }
);

/* 8. Store */
export interface IStore extends Document {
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
  isActive: boolean;
}
const StoreSchema = new Schema<IStore>(
  {
    name: { type: String, required: true },
    branchName: { type: String, required: true },
    branchNameGu: String,
    address: { type: String, required: true },
    addressGu: String,
    phone: { type: String, required: true },
    whatsapp: { type: String, required: true },
    mapsUrl: { type: String, required: true },
    hours: { type: String, default: 'Confirm by phone before visiting' },
    hoursGu: String,
    image: String,
    isPrimary: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* 9. GalleryItem */
export interface IGalleryItem extends Document {
  title: string;
  titleGu?: string;
  caption?: string;
  imageUrl: string;
  instagramUrl: string;
  handle: string;
  mediaType: 'image' | 'reel';
  isConceptOrPrivatePreview: boolean;
  isPublished: boolean;
  sortOrder: number;
}
const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true },
    titleGu: String,
    caption: String,
    imageUrl: { type: String, required: true },
    instagramUrl: { type: String, required: true },
    handle: { type: String, default: '@dada_perfume_surat' },
    mediaType: { type: String, enum: ['image', 'reel'], default: 'image' },
    isConceptOrPrivatePreview: { type: Boolean, default: true },
    isPublished: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* 10. WebsiteSettings */
export interface IWebsiteSettings extends Document {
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
const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    brandName: { type: String, default: 'DADA PERFUME' },
    whatsappNumber: { type: String, default: '919737913964' },
    secondaryPhone: { type: String, default: '919624128344' },
    instagramHandle: { type: String, default: '@dada_perfume_surat' },
    instagramUrl: { type: String, default: 'https://www.instagram.com/dada_perfume_surat/' },
    showAxtrevaCredit: { type: Boolean, default: true },
    allowPublicIndexing: { type: Boolean, default: false },
    onlinePaymentsEnabled: { type: Boolean, default: false },
    announcementText: String,
    announcementTextGu: String,
  },
  { timestamps: true }
);

/* 11. Banner */
export interface IBanner extends Document {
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
  isActive: boolean;
}
const BannerSchema = new Schema<IBanner>(
  {
    key: { type: String, required: true, unique: true },
    headline: { type: String, required: true },
    headlineGu: String,
    headlineHi: String,
    subheadline: { type: String, required: true },
    subheadlineGu: String,
    subheadlineHi: String,
    imageUrl: { type: String, required: true },
    mobileImageUrl: String,
    ctaLabel: { type: String, default: 'Explore Collection' },
    ctaLink: { type: String, default: '/collection' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* 12. InventoryMovement */
export interface IInventoryMovement extends Document {
  productId: string;
  variantId: string;
  delta: number;
  reason: 'manual_adjustment' | 'order_confirmed' | 'restock' | 'return';
  note?: string;
}
const InventoryMovementSchema = new Schema<IInventoryMovement>(
  {
    productId: { type: String, required: true },
    variantId: { type: String, required: true },
    delta: { type: Number, required: true },
    reason: { type: String, enum: ['manual_adjustment', 'order_confirmed', 'restock', 'return'], required: true },
    note: String,
  },
  { timestamps: true }
);

export const AdminUser = mongoose.models.AdminUser || mongoose.model<IAdminUser>('AdminUser', AdminUserSchema);
export const Category = mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);
export const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
export const Enquiry = mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
export const Order = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
export const Review = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
export const Store = mongoose.models.Store || mongoose.model<IStore>('Store', StoreSchema);
export const GalleryItem = mongoose.models.GalleryItem || mongoose.model<IGalleryItem>('GalleryItem', GalleryItemSchema);
export const WebsiteSettings =
  mongoose.models.WebsiteSettings || mongoose.model<IWebsiteSettings>('WebsiteSettings', WebsiteSettingsSchema);
export const Banner = mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);
export const InventoryMovement =
  mongoose.models.InventoryMovement || mongoose.model<IInventoryMovement>('InventoryMovement', InventoryMovementSchema);
