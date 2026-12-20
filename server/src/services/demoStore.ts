import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  INITIAL_DEMO_BANNERS,
  INITIAL_DEMO_CATEGORIES,
  INITIAL_DEMO_GALLERY,
  INITIAL_DEMO_PRODUCTS,
  INITIAL_DEMO_SETTINGS,
  INITIAL_DEMO_STORES,
  type DemoProduct,
} from '../seeds/demoData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR =
  process.env.DEMO_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'dada-perfume-data') : path.resolve(__dirname, '../../data'));
const STORE_FILE = path.join(DATA_DIR, 'demo-store.json');

export interface DemoEnquiry {
  _id: string;
  name: string;
  phone: string;
  enquiryType: 'product' | 'courier' | 'wholesale' | 'gift' | 'general';
  preferredFragrance?: string;
  pinCode?: string;
  message: string;
  source: 'contact_form' | 'whatsapp_bag' | 'quiz';
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DemoOrder {
  _id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  pinCode?: string;
  shippingAddress?: string;
  items: Array<{
    productId: string;
    productName: string;
    variantId?: string;
    variantLabel: string;
    quantity: number;
    unitPricePaise: number;
    lineTotalPaise: number;
  }>;
  subtotalPaise: number;
  deliveryChargePaise: number;
  totalPaise: number;
  status: 'Enquiry' | 'Pending confirmation' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  paymentMethod: 'whatsapp_manual' | 'upi' | 'cod' | 'razorpay';
  statusHistory: Array<{ status: string; note?: string; changedAt: string }>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DemoReview {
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

export interface DemoState {
  products: DemoProduct[];
  categories: typeof INITIAL_DEMO_CATEGORIES;
  stores: typeof INITIAL_DEMO_STORES;
  gallery: typeof INITIAL_DEMO_GALLERY;
  settings: typeof INITIAL_DEMO_SETTINGS;
  banners: typeof INITIAL_DEMO_BANNERS;
  enquiries: DemoEnquiry[];
  orders: DemoOrder[];
  reviews: DemoReview[];
}

function getDefaultState(): DemoState {
  return {
    products: structuredClone(INITIAL_DEMO_PRODUCTS),
    categories: structuredClone(INITIAL_DEMO_CATEGORIES),
    stores: structuredClone(INITIAL_DEMO_STORES),
    gallery: structuredClone(INITIAL_DEMO_GALLERY),
    settings: structuredClone(INITIAL_DEMO_SETTINGS),
    banners: structuredClone(INITIAL_DEMO_BANNERS),
    enquiries: [],
    orders: [],
    reviews: [], // Intentionally empty until genuine approved reviews are added
  };
}

let state: DemoState | null = null;

function loadState(): DemoState {
  if (state) return state;
  if (fs.existsSync(STORE_FILE)) {
    state = JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8')) as DemoState;
    return state;
  }
  const fresh = getDefaultState();
  commit(fresh);
  return fresh;
}

function commit(next: DemoState) {
  state = next;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = STORE_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(next, null, 2), 'utf-8');
    fs.renameSync(tmp, STORE_FILE);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== 'EROFS' && code !== 'EACCES') {
      console.warn('[DemoStore] Non-fatal persistence warning:', code || error);
    }
  }
}

export const demoStore = {
  getState: loadState,
  commit,
  save: () => commit(loadState()),
  reset: () => { const next=getDefaultState();commit(next);return next; },
};
