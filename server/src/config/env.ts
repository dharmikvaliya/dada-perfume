import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

export type AppMode = 'demo' | 'production';

const rawMode = (process.env.APP_MODE || 'demo').toLowerCase();
export const APP_MODE: AppMode = rawMode === 'production' ? 'production' : 'demo';

export const env = {
  APP_MODE,
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 5000),
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  MONGODB_URI: process.env.MONGODB_URI || '',
  JWT_SECRET: process.env.JWT_SECRET || 'dada-perfume-demo-local-secret-key-2026',
  COOKIE_SECURE: process.env.COOKIE_SECURE === 'true',
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
};

export function validateProductionConfig(): void {
  if (env.APP_MODE !== 'production') return;
  const missing: string[] = [];
  if (!env.MONGODB_URI) missing.push('MONGODB_URI');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    missing.push('JWT_SECRET (min 32 chars)');
  }
  if (missing.length > 0) {
    throw new Error(
      `Production mode requires explicit configuration: ${missing.join(', ')}. Refusing to fall back to demo mode.`
    );
  }
}
