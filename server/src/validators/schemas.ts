import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^(?=(?:\D*\d){8,15}\D*$)\+?[\d -]{8,18}$/, 'Enter a valid phone number'),
  enquiryType: z.enum(['product', 'courier', 'wholesale', 'gift', 'general']).default('general'),
  preferredFragrance: z.string().trim().max(120).optional().default(''),
  pinCode: z
    .string()
    .trim()
    .regex(/^(\d{6})?$/, 'PIN code must be 6 digits')
    .optional()
    .default(''),
  message: z.string().trim().min(5, 'Please enter a short message').max(1000),
  source: z.enum(['contact_form', 'whatsapp_bag', 'quiz']).optional().default('contact_form'),
});

export const recommendationSchema = z.object({
  occasion: z.string().trim().min(1),
  fragranceStyle: z.string().trim().min(1),
  intensity: z.string().trim().min(1),
  shoppingFor: z.string().trim().min(1),
  budget: z.string().trim().min(1),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

export const variantSchema = z.object({
  id: z.string().min(1),
  sizeMl: z.number().int().positive(),
  label: z.string().trim(),
  sku: z.string().trim().min(1),
  pricePaise: z.number().int().nonnegative().nullable(),
  mrpPaise: z.number().int().nonnegative().nullable().optional().default(null),
  stockKnown: z.boolean().optional(),
  stock: z.number().int().nonnegative().default(0),
  isAvailable: z.boolean().default(true),
  verificationStatus: z.enum(['verified', 'provisional']).default('provisional'),
});

export const productUpsertSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  shortDescription: z.string().trim().min(5).max(500),
  shortDescriptionGu: z.string().trim().max(500).optional().default(''),
  shortDescriptionHi: z.string().trim().max(500).optional().default(''),
  detailedDescription: z.string().trim().max(2500).optional().default(''),
  detailedDescriptionGu: z.string().trim().max(2500).optional().default(''),
  detailedDescriptionHi: z.string().trim().max(2500).optional().default(''),
  primaryImage: z.string().trim().min(1),
  gallery: z.array(z.string().trim()).optional().default([]),
  fragranceFamily: z.string().trim().optional().default(''),
  concentration: z.string().trim().optional().default(''),
  topNotes: z.array(z.string().trim()).optional().default([]),
  heartNotes: z.array(z.string().trim()).optional().default([]),
  baseNotes: z.array(z.string().trim()).optional().default([]),
  notesConfirmed: z.boolean().optional().default(false),
  occasion: z.array(z.string().trim()).optional().default([]),
  season: z.array(z.string().trim()).optional().default([]),
  genderPreference: z.enum(['Unisex', 'Masculine', 'Feminine']).optional().default('Unisex'),
  intensity: z.enum(['Light', 'Balanced', 'Strong']).optional().default('Balanced'),
  longevity: z.string().trim().optional().default(''),
  projection: z.string().trim().optional().default(''),
  packagingDetails: z.string().trim().optional().default(''),
  variants: z.array(variantSchema).min(1),
  isFeatured: z.boolean().optional().default(false),
  isBestseller: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  isArchived: z.boolean().optional().default(false),
  verificationStatus: z.enum(['verified', 'provisional', 'concept']).optional().default('provisional'),
  isConceptImage: z.boolean().optional().default(true),
});

export const orderCreateSchema = z.object({
  customerName: z.string().trim().min(2),
  customerPhone: z.string().trim().min(8),
  pinCode: z.string().trim().optional().default(''),
  shippingAddress: z.string().trim().optional().default(''),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        variantId: z.string().min(1),
        quantity: z.number().int().positive(),
        overrideUnitPricePaise: z.number().int().nonnegative().optional(),
      })
    )
    .min(1),
  deliveryChargePaise: z.number().int().nonnegative().optional().default(0),
  paymentMethod: z.enum(['whatsapp_manual', 'upi', 'cod', 'razorpay']).optional().default('whatsapp_manual'),
  paymentStatus: z.enum(['unpaid', 'paid', 'refunded']).optional().default('unpaid'),
  status: z
    .enum(['Enquiry', 'Pending confirmation', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned'])
    .optional()
    .default('Confirmed'),
  notes: z.string().trim().optional().default(''),
});

export const orderStatusUpdateSchema = z.object({
  restock: z.boolean().optional(),
  status: z.enum(['Enquiry', 'Pending confirmation', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned']),
  paymentStatus: z.enum(['unpaid', 'paid', 'refunded']).optional(),
  note: z.string().trim().optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(['new', 'contacted', 'resolved', 'archived']),
  adminNotes: z.string().trim().optional(),
});

export const reviewCreateSchema = z.object({
  customerName: z.string().trim().min(2),
  productName: z.string().trim().min(1),
  reviewText: z.string().trim().min(5).max(1000),
  rating: z.number().int().min(1).max(5),
  reviewDate: z.string().trim().min(4),
  source: z.enum(['in_store', 'whatsapp', 'instagram']).default('whatsapp'),
  isApproved: z.boolean().default(false),
  isVerifiedPurchase: z.boolean().default(false),
});

export const settingsUpdateSchema = z.object({
  brandName: z.string().trim().min(2).optional(),
  whatsappNumber: z.string().trim().regex(/^\d{10,15}$/).optional(),
  secondaryPhone: z.string().trim().regex(/^\d{10,15}$/).optional(),
  instagramHandle: z.string().trim().optional(),
  instagramUrl: z.string().trim().url().optional(),
  showAxtrevaCredit: z.boolean().optional(),
  allowPublicIndexing: z.boolean().optional(),
  announcementText: z.string().trim().optional(),
  announcementTextGu: z.string().trim().optional(),
});
