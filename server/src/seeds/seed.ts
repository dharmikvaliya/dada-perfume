import mongoose from 'mongoose';
import { env, validateProductionConfig } from '../config/env.js';
import { Banner, Category, GalleryItem, Product, Store, WebsiteSettings } from '../models/index.js';
import { demoStore } from '../services/demoStore.js';
import {
  INITIAL_DEMO_BANNERS,
  INITIAL_DEMO_CATEGORIES,
  INITIAL_DEMO_GALLERY,
  INITIAL_DEMO_PRODUCTS,
  INITIAL_DEMO_SETTINGS,
  INITIAL_DEMO_STORES,
} from './demoData.js';

async function seed(): Promise<void> {
  if (env.APP_MODE === 'demo') {
    demoStore.reset();
    console.log('Demo store seeded successfully at server/data/demo-store.json');
    return;
  }

  validateProductionConfig();
  await mongoose.connect(env.MONGODB_URI);

  for (const prod of INITIAL_DEMO_PRODUCTS) {
    const { _id: _ignore, createdAt: _c, updatedAt: _u, ...rest } = prod;
    await Product.findOneAndUpdate({ slug: prod.slug }, { $setOnInsert: rest }, { upsert: true });
  }

  for (const cat of INITIAL_DEMO_CATEGORIES) {
    const { _id: _ignore, ...rest } = cat;
    await Category.findOneAndUpdate({ slug: cat.slug }, { $setOnInsert: rest }, { upsert: true });
  }

  for (const store of INITIAL_DEMO_STORES) {
    const { _id: _ignore, ...rest } = store;
    await Store.findOneAndUpdate({ branchName: store.branchName }, { $setOnInsert: rest }, { upsert: true });
  }

  for (const gal of INITIAL_DEMO_GALLERY) {
    const { _id: _ignore, ...rest } = gal;
    await GalleryItem.findOneAndUpdate({ title: gal.title }, { $setOnInsert: rest }, { upsert: true });
  }

  for (const banner of INITIAL_DEMO_BANNERS) {
    const { _id: _ignore, ...rest } = banner;
    await Banner.findOneAndUpdate({ key: banner.key }, { $setOnInsert: rest }, { upsert: true });
  }

  const existingSettings = await WebsiteSettings.findOne();
  if (!existingSettings) {
    await WebsiteSettings.create(INITIAL_DEMO_SETTINGS);
  }

  console.log('Production MongoDB seeded idempotently.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
