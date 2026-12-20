import mongoose from 'mongoose';
import { createApp } from './app.js';
import { env, validateProductionConfig } from './config/env.js';
import { demoStore } from './services/demoStore.js';

async function bootstrap(): Promise<void> {
  validateProductionConfig();

  if (env.APP_MODE === 'production') {
    await mongoose.connect(env.MONGODB_URI);
    console.log('[DADA PERFUME API] Connected to MongoDB (production mode)');
  } else {
    demoStore.getState();
    console.log('[DADA PERFUME API] Running in DEMO mode (local JSON persistence, no MongoDB required)');
  }

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`[DADA PERFUME API] Listening on http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('[DADA PERFUME API] Fatal startup error:', err);
  process.exit(1);
});
