import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';
import {
  Banner,
  Category,
  Enquiry,
  GalleryItem,
  Product,
  Review,
  Store,
  WebsiteSettings,
} from '../models/index.js';
import { demoStore } from '../services/demoStore.js';
import { getPaymentServiceStatus } from '../services/paymentService.js';
import { computeFragranceRecommendations, type ProductLike } from '../services/recommendationService.js';
import { enquirySchema, recommendationSchema } from '../validators/schemas.js';

export const publicRouter = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiries submitted. Please try again shortly or use WhatsApp.' },
});

publicRouter.get('/health', (_req, res) => {
  res.json({
    success: true,
    mode: env.APP_MODE,
    timestamp: new Date().toISOString(),
    payment: getPaymentServiceStatus(),
  });
});

publicRouter.get('/products', async (req, res, next) => {
  try {
    const search = String(req.query.search || '').trim().toLowerCase();
    const aliases: Record<string,string> = {
      'દુબઈ':'dubai night','दुबई':'dubai night','એડી':'ad special','एडी':'ad special',
      'ઇમેજિનેશન':'imagination','इमेजिनेशन':'imagination','અરેબિક':'arabic','अरेबिक':'arabic',
      'કૂલ માઇન્ડ':'cool mind','कूल माइंड':'cool mind','મસ્ક':'musk','मस्क':'musk',
    };
    const term = aliases[search] || search;
    const literal = (s:string) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const family = String(req.query.family || '').trim().toLowerCase();
    const featured = req.query.featured === 'true';

    if (env.APP_MODE === 'demo') {
      let items = demoStore
        .getState()
        .products.filter((p) => p.isPublished && !p.isArchived);

      if (search) {
        items = items.filter(
          (p) =>
            p.name.toLowerCase().includes(term) || p.shortDescriptionGu?.includes(search) || p.shortDescriptionHi?.includes(search) ||
            p.shortDescription.toLowerCase().includes(search) ||
            p.fragranceFamily.toLowerCase().includes(search)
        );
      }
      if (family) {
        items = items.filter((p) => p.fragranceFamily.toLowerCase().includes(family));
      }
      if (featured) {
        items = items.filter((p) => p.isFeatured);
      }
      res.json({ success: true, mode: 'demo', data: items });
      return;
    }

    const filter: Record<string, unknown> = { isPublished: true, isArchived: false };
    if (featured) filter.isFeatured = true;
    if (family) filter.fragranceFamily = literal(family);
    if (search) {
      filter.$or = [
        { name: literal(term) }, { shortDescriptionGu: literal(search) }, { shortDescriptionHi: literal(search) },
        { shortDescription: literal(term) },
        { fragranceFamily: literal(term) },
      ];
    }
    const items = await Product.find(filter).sort({ isFeatured: -1, createdAt: 1 }).lean();
    res.json({ success: true, mode: 'production', data: items });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/products/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    if (env.APP_MODE === 'demo') {
      const product = demoStore
        .getState()
        .products.find((p) => p.slug === slug && p.isPublished && !p.isArchived);
      if (!product) {
        res.status(404).json({ success: false, message: 'Fragrance not found' });
        return;
      }
      res.json({ success: true, mode: 'demo', data: product });
      return;
    }

    const product = await Product.findOne({ slug, isPublished: true, isArchived: false }).lean();
    if (!product) {
      res.status(404).json({ success: false, message: 'Fragrance not found' });
      return;
    }
    res.json({ success: true, mode: 'production', data: product });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/categories', async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      const data = demoStore.getState().categories.filter((c) => c.isActive);
      res.json({ success: true, data });
      return;
    }
    const data = await Category.find({ isActive: true }).sort({ sortOrder: 1 }).lean();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/stores', async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      const data = demoStore.getState().stores.filter((s) => s.isActive);
      res.json({ success: true, data });
      return;
    }
    const data = await Store.find({ isActive: true }).sort({ isPrimary: -1 }).lean();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/reviews', async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      const data = demoStore.getState().reviews.filter((r) => r.isApproved);
      res.json({ success: true, data });
      return;
    }
    const data = await Review.find({ isApproved: true }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/gallery', async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      const data = demoStore
        .getState()
        .gallery.filter((g) => g.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder);
      res.json({ success: true, data });
      return;
    }
    const data = await GalleryItem.find({ isPublished: true }).sort({ sortOrder: 1 }).lean();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/settings', async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({
        success: true,
        mode: 'demo',
        data: demoStore.getState().settings,
        banners: demoStore.getState().banners.filter((b) => b.isActive),
      });
      return;
    }
    const settings = await WebsiteSettings.findOne().lean();
    const banners = await Banner.find({ isActive: true }).lean();
    res.json({ success: true, mode: 'production', data: settings, banners });
  } catch (err) {
    next(err);
  }
});

publicRouter.post('/enquiries', enquiryLimiter, async (req, res, next) => {
  try {
    const parsed = enquirySchema.parse(req.body);
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const now = new Date().toISOString();
      const enquiry = {
        _id: `enq_${Date.now()}`,
        ...parsed,
        status: 'new' as const,
        createdAt: now,
        updatedAt: now,
      };
      state.enquiries.unshift(enquiry);
      demoStore.save();
      res.status(201).json({
        success: true,
        mode: 'demo',
        message: 'Enquiry recorded in local demo store. Use WhatsApp for immediate response from Ashish Dhola.',
        data: { _id: enquiry._id, createdAt: enquiry.createdAt },
      });
      return;
    }

    const created = await Enquiry.create({ ...parsed, status: 'new' });
    res.status(201).json({
      success: true,
      mode: 'production',
      message: 'Enquiry submitted successfully.',
      data: { _id: created._id },
    });
  } catch (err) {
    next(err);
  }
});

publicRouter.post('/fragrance-recommendations', async (req, res, next) => {
  try {
    const parsed = recommendationSchema.parse(req.body);
    const products =
      env.APP_MODE === 'demo'
        ? demoStore.getState().products
        : await Product.find({ isPublished: true, isArchived: false }).lean();

    const result = computeFragranceRecommendations(products as unknown as ProductLike[], parsed);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});
