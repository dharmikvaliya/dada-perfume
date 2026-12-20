import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import { ApiError } from '../middleware/errorHandler.js';
import type { DemoOrder } from '../services/demoStore.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env.js';
import {
  ADMIN_COOKIE_NAME,
  requireAdminAuth,
  signAdminToken,
  type AuthenticatedRequest,
} from '../middleware/auth.js';
import {
  AdminUser,
  Banner,
  Category,
  Enquiry,
  GalleryItem,
  InventoryMovement,
  Order,
  Product,
  Review,
  Store,
  WebsiteSettings,
} from '../models/index.js';
import { demoStore } from '../services/demoStore.js';
import {
  adminLoginSchema,
  enquiryUpdateSchema,
  orderCreateSchema,
  orderStatusUpdateSchema,
  productUpsertSchema,
  reviewCreateSchema,
  settingsUpdateSchema,
} from '../validators/schemas.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DEMO_DATA_DIR || path.resolve(__dirname, '../../data');
const ADMIN_FILE = path.join(DATA_DIR, 'admin-users.json');
const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

export interface LocalAdminRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: 'owner' | 'manager';
  isActive: boolean;
}

export function loadLocalAdmins(): LocalAdminRecord[] {
  try {
    if (fs.existsSync(ADMIN_FILE)) {
      return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf-8')) as LocalAdminRecord[];
    }
  } catch {
    // ignore
  }
  return [];
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Try again later.' },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!allowed.includes(file.mimetype)) {
      cb(new Error('Only JPEG, PNG, WebP, and AVIF images are allowed'));
      return;
    }
    cb(null, true);
  },
});

export const adminRouter = Router();

adminRouter.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = adminLoginSchema.parse(req.body);
    const normalizedEmail = email.toLowerCase();

    let adminRecord: LocalAdminRecord | null = null;

    if (env.APP_MODE === 'demo') {
      const admins = loadLocalAdmins();
      adminRecord = admins.find((a) => a.email.toLowerCase() === normalizedEmail && a.isActive) || null;
      if (!adminRecord && admins.length === 0) {
        res.status(401).json({
          success: false,
          message: 'No local admin account configured. Run "npm run create-admin" first.',
        });
        return;
      }
    } else {
      const user = await AdminUser.findOne({ email: normalizedEmail, isActive: true });
      if (user) {
        adminRecord = {
          id: String(user._id),
          email: user.email,
          name: user.name,
          passwordHash: user.passwordHash,
          role: user.role,
          isActive: user.isActive,
        };
      }
    }

    if (!adminRecord) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    const valid = await bcrypt.compare(password, adminRecord.passwordHash);
    if (!valid) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    const token = signAdminToken({
      id: adminRecord.id,
      email: adminRecord.email,
      name: adminRecord.name,
      role: adminRecord.role,
    });

    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: env.COOKIE_SECURE,
      maxAge: 12 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: {
        id: adminRecord.id,
        email: adminRecord.email,
        name: adminRecord.name,
        role: adminRecord.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/logout', (_req, res) => {
  res.clearCookie(ADMIN_COOKIE_NAME, { httpOnly: true, sameSite: 'lax', secure: env.COOKIE_SECURE });
  res.json({ success: true, message: 'Logged out' });
});

adminRouter.get('/me', requireAdminAuth, (req: AuthenticatedRequest, res) => {
  res.json({ success: true, data: req.admin });
});

adminRouter.get('/dashboard', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const nonArchived = state.products.filter((p) => !p.isArchived);
      const activeProducts = nonArchived.filter((p) => p.isPublished);
      let lowStock = 0;
      let outOfStock = 0;
      for (const p of nonArchived) {
        if (p.variants.some(v=>v.stockKnown===false)) continue;
        const totalStock = p.variants.reduce((acc, v) => acc + v.stock, 0);
        if (totalStock === 0) outOfStock++;
        else if (totalStock <= 5) lowStock++;
      }

      const paidRevenuePaise = state.orders
        .filter((o) => o.paymentStatus === 'paid' && o.status !== 'Cancelled' && o.status !== 'Returned')
        .reduce((acc, o) => acc + o.totalPaise, 0);

      res.json({
        success: true,
        mode: 'demo',
        data: {
          totalProducts: nonArchived.length,
          activeProducts: activeProducts.length,
          lowStockProducts: lowStock,
          outOfStockProducts: outOfStock,
          newEnquiries: state.enquiries.filter((e) => e.status === 'new').length,
          pendingOrders: state.orders.filter((o) => o.status === 'Pending confirmation' || o.status === 'Enquiry').length,
          confirmedOrders: state.orders.filter((o) => o.status === 'Confirmed' || o.status === 'Packed' || o.status === 'Shipped').length,
          deliveredOrders: state.orders.filter((o) => o.status === 'Delivered').length,
          paidRevenuePaise,
        },
      });
      return;
    }

    const [products, newEnquiries, orders] = await Promise.all([
      Product.find({ isArchived: false }).lean(),
      Enquiry.countDocuments({ status: 'new' }),
      Order.find().lean(),
    ]);

    let lowStock = 0;
    let outOfStock = 0;
    for (const p of products) {
      if (p.variants?.some((v:{stockKnown?:boolean})=>v.stockKnown===false)) continue;
      const totalStock = (p.variants || []).reduce((acc: number, v: { stock?: number }) => acc + (v.stock || 0), 0);
      if (totalStock === 0) outOfStock++;
      else if (totalStock <= 5) lowStock++;
    }

    const paidRevenuePaise = orders
      .filter((o) => o.paymentStatus === 'paid' && o.status !== 'Cancelled' && o.status !== 'Returned')
      .reduce((acc, o) => acc + o.totalPaise, 0);

    res.json({
      success: true,
      mode: 'production',
      data: {
        totalProducts: products.length,
        activeProducts: products.filter((p) => p.isPublished).length,
        lowStockProducts: lowStock,
        outOfStockProducts: outOfStock,
        newEnquiries,
        pendingOrders: orders.filter((o) => o.status === 'Pending confirmation' || o.status === 'Enquiry').length,
        confirmedOrders: orders.filter((o) => o.status === 'Confirmed' || o.status === 'Packed' || o.status === 'Shipped').length,
        deliveredOrders: orders.filter((o) => o.status === 'Delivered').length,
        paidRevenuePaise,
      },
    });
  } catch (err) {
    next(err);
  }
});

/* Products CRUD */
adminRouter.get('/products', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().products });
      return;
    }
    const items = await Product.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/products', requireAdminAuth, async (req, res, next) => {
  try {
    const parsed = productUpsertSchema.parse(req.body);
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      if (state.products.some((p) => p.slug === parsed.slug)) {
        res.status(409).json({ success: false, message: 'A product with this slug already exists' });
        return;
      }
      const now = new Date().toISOString();
      const created = {
        _id: `prod_${Date.now()}`,
        ...parsed,
        createdAt: now,
        updatedAt: now,
      };
      state.products.unshift(created);
      demoStore.save();
      res.status(201).json({ success: true, data: created });
      return;
    }
    const created = await Product.create(parsed);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/products/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const parsed = productUpsertSchema.partial().parse(req.body);
    const { id } = req.params;
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const idx = state.products.findIndex((p) => p._id === id);
      if (idx === -1) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }
      if (parsed.slug && state.products.some((p,i)=>i!==idx && p.slug===parsed.slug)){
        throw new ApiError(409,'Another fragrance uses this URL.');
      }
      state.products[idx] = {
        ...state.products[idx],
        ...parsed,
        updatedAt: new Date().toISOString(),
      };
      demoStore.save();
      res.json({ success: true, data: state.products[idx] });
      return;
    }
    const updated = await Product.findByIdAndUpdate(id, parsed, { new: true });
    if (!updated) {
      res.status(404).json({ success: false, message: 'Product not found' });
      return;
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete('/products/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const idx = state.products.findIndex((p) => p._id === id);
      if (idx === -1) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }
      state.products[idx].isArchived = true;
      state.products[idx].isPublished = false;
      demoStore.save();
      res.json({ success: true, message: 'Product archived' });
      return;
    }
    const updated = await Product.findByIdAndUpdate(id, { isArchived: true, isPublished: false }, { new: true });
    if (!updated) {
      res.status(404).json({ success: false, message: 'Product not found' });
      return;
    }
    res.json({ success: true, message: 'Product archived' });
  } catch (err) {
    next(err);
  }
});

/* Upload image (Local in demo, Cloudinary if configured in production) */
adminRouter.post('/uploads', requireAdminAuth, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: 'Image file is required' });
      return;
    }

    if (
      env.APP_MODE === 'production' &&
      env.CLOUDINARY_CLOUD_NAME &&
      env.CLOUDINARY_API_KEY &&
      env.CLOUDINARY_API_SECRET
    ) {
      cloudinary.config({
        cloud_name: env.CLOUDINARY_CLOUD_NAME,
        api_key: env.CLOUDINARY_API_KEY,
        api_secret: env.CLOUDINARY_API_SECRET,
      });
      const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      const result = await cloudinary.uploader.upload(base64, {
        folder: 'dada-perfume/products',
        resource_type: 'image',
      });
      res.status(201).json({ success: true, data: { url: result.secure_url } });
      return;
    }

    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    const ext = req.file.mimetype.split('/')[1] || 'webp';
    const safeName = `dp-${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`;
    fs.writeFileSync(path.join(UPLOAD_DIR, safeName), req.file.buffer);
    res.status(201).json({ success: true, data: { url: `/uploads/${safeName}` } });
  } catch (err) {
    next(err);
  }
});

/* Enquiries */
adminRouter.get('/enquiries', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().enquiries });
      return;
    }
    const items = await Enquiry.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/enquiries/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const parsed = enquiryUpdateSchema.parse(req.body);
    const { id } = req.params;
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const item = state.enquiries.find((e) => e._id === id);
      if (!item) {
        res.status(404).json({ success: false, message: 'Enquiry not found' });
        return;
      }
      item.status = parsed.status;
      if (parsed.adminNotes !== undefined) item.adminNotes = parsed.adminNotes;
      item.updatedAt = new Date().toISOString();
      demoStore.save();
      res.json({ success: true, data: item });
      return;
    }
    const updated = await Enquiry.findByIdAndUpdate(id, parsed, { new: true });
    if (!updated) {
      res.status(404).json({ success: false, message: 'Enquiry not found' });
      return;
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

/* Orders (Server-side totals in integer paise) */
adminRouter.get('/orders', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().orders });
      return;
    }
    const items = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
});

type InventoryProduct = {
  _id: unknown; name:string; isArchived:boolean; isPublished:boolean;
  variants: Array<{id:string;label:string;stock:number;stockKnown?:boolean;
    isAvailable:boolean;pricePaise?:number|null}>;
};

function applyMovement(products: InventoryProduct[], item: DemoOrder['items'][number], sign: 1|-1) {
  const product=products.find(p=>String(p._id)===item.productId);
  const v=product?.variants.find(x=>x.id===item.variantId);
  if(!product || !v || v.stockKnown===false) throw new ApiError(400,'Enter actual stock for this size first.');
  if(sign===-1 && (!v.isAvailable || product.isArchived || !product.isPublished ||
    v.stock < item.quantity || item.unitPricePaise<=0)) {
    throw new ApiError(400,'Check availability, stock and agreed price for '+product.name);
  }
  v.stock+=sign*item.quantity;
}

const allowed: Record<string,string[]> = {
  Enquiry:['Pending confirmation','Confirmed','Cancelled'],
  'Pending confirmation':['Confirmed','Cancelled'],
  Confirmed:['Packed','Cancelled'], Packed:['Shipped','Cancelled'],
  Shipped:['Delivered','Returned'], Delivered:['Returned'], Returned:[], Cancelled:[]
};

type OrderData=Pick<DemoOrder,'status'|'items'|'paymentStatus'|'orderNumber'>;
function moveOrder(products:InventoryProduct[],order:OrderData,change:ReturnType<typeof orderStatusUpdateSchema.parse>) {
  const from=order.status;
  if(from!==change.status && !allowed[from].includes(change.status)) throw new ApiError(400,'Invalid order status change');
  const sign = from===change.status ? 0 : change.status==='Confirmed' ? -1 :
    (change.status==='Cancelled' && ['Confirmed','Packed'].includes(from)) ||
    (change.status==='Returned' && change.restock) ? 1 : 0;
  if(sign) for(const item of order.items) applyMovement(products,item,sign);
  order.status=change.status;
  if(change.paymentStatus) order.paymentStatus=change.paymentStatus;
  return sign;
}

async function saveMovements(order:OrderData,sign:number,session:mongoose.ClientSession){
  if(!sign) return;
  await InventoryMovement.insertMany(order.items.map(item=>({
    productId:item.productId,variantId:item.variantId,delta:sign*item.quantity,
    reason:sign<0?'order_confirmed':order.status==='Returned'?'return':'restock',
    note:'Order '+order.orderNumber
  })),{session});
}

adminRouter.post('/orders', requireAdminAuth, async (req,res,next)=>{
  try {
    const parsed=orderCreateSchema.parse(req.body);
    if(!['Confirmed','Enquiry','Pending confirmation'].includes(parsed.status)) throw new ApiError(400,'Invalid initial status');
    const now=new Date().toISOString();
    const orderNumber='DP-'+randomUUID().slice(0,12);
    function prepare(products:InventoryProduct[]):DemoOrder {
      const items=parsed.items.map(line=>{
        const p=products.find(x=>String(x._id)===line.productId);
        const v=p?.variants.find(x=>x.id===line.variantId);
        if(!p || !v || p.isArchived || !p.isPublished) throw new ApiError(400,'Unknown or archived product or size');
        const price=line.overrideUnitPricePaise??v.pricePaise??0;
        return {productId:line.productId,variantId:v.id,variantLabel:v.label||'By request',
          productName:p.name,quantity:line.quantity,unitPricePaise:price,lineTotalPaise:price*line.quantity};
      });
      const subtotalPaise=items.reduce((sum,i)=>sum+i.lineTotalPaise,0);
      if(parsed.status==='Confirmed') for(const item of items) applyMovement(products,item,-1);
      return {...parsed,_id:'ord_'+randomUUID(),orderNumber,items,subtotalPaise,
        totalPaise:subtotalPaise+parsed.deliveryChargePaise,createdAt:now,updatedAt:now,
        statusHistory:[{status:parsed.status,note:'Recorded by admin',changedAt:now}]};
    }
    if(env.APP_MODE==='demo'){
      const draft=structuredClone(demoStore.getState());
      const order=prepare(draft.products);
      draft.orders.unshift(order);
      demoStore.commit(draft);
      res.status(201).json({success:true,data:order});
      return;
    }
    const created=await mongoose.connection.transaction(async session=>{
      const products=await Product.find({_id:{$in:parsed.items.map(i=>i.productId)}}).session(session);
      const {_id,...order}=prepare(products);
      if(order.status==='Confirmed'){
        for(const p of products) await p.save({session});
        await saveMovements(order,-1,session);
      }
      return (await Order.create([order],{session}))[0];
    });
    res.status(201).json({success:true,data:created});
  } catch(error){next(error)}
});

adminRouter.patch('/orders/:id', requireAdminAuth, async (req,res,next)=>{
  try {
    const change=orderStatusUpdateSchema.parse(req.body);
    const now=new Date();
    const entry={status:change.status,note:change.note||'Status updated'};
    if(env.APP_MODE==='demo'){
      const draft=structuredClone(demoStore.getState());
      const order=draft.orders.find(o=>o._id===req.params.id);
      if(!order) throw new ApiError(404,'Order not found');
      moveOrder(draft.products,order,change);
      order.statusHistory.push({...entry,changedAt:now.toISOString()});
      order.updatedAt=now.toISOString();
      demoStore.commit(draft);
      res.json({success:true,data:order});
      return;
    }
    const updated=await mongoose.connection.transaction(async session=>{
      const order=await Order.findById(req.params.id).session(session);
      if(!order) throw new ApiError(404,'Order not found');
      const products=await Product.find({_id:{$in:order.items.map((i:{productId:string})=>i.productId)}}).session(session);
      const sign=moveOrder(products,order,change);
      if(sign) for(const product of products) await product.save({session});
      await saveMovements(order,sign,session);
      order.statusHistory.push({...entry,changedAt:now});
      return order.save({session});
    });
    res.json({success:true,data:updated});
  } catch(error){next(error)}
});

adminRouter.patch('/settings', requireAdminAuth, async (req, res, next) => {
  try {
    const parsed = settingsUpdateSchema.parse(req.body);
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      state.settings = { ...state.settings, ...parsed };
      demoStore.save();
      res.json({ success: true, data: state.settings });
      return;
    }
    const updated = await WebsiteSettings.findOneAndUpdate({}, parsed, { new: true, upsert: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

/* Reviews */
adminRouter.get('/reviews', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().reviews });
      return;
    }
    const items = await Review.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/reviews', requireAdminAuth, async (req, res, next) => {
  try {
    const parsed = reviewCreateSchema.parse(req.body);
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const created = { _id: `rev_${Date.now()}`, ...parsed };
      state.reviews.unshift(created);
      demoStore.save();
      res.status(201).json({ success: true, data: created });
      return;
    }
    const created = await Review.create(parsed);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/reviews/:id/approve', requireAdminAuth, async (req, res, next) => {
  try {
    const isApproved = Boolean(req.body.isApproved);
    const { id } = req.params;
    if (env.APP_MODE === 'demo') {
      const state = demoStore.getState();
      const rev = state.reviews.find((r) => r._id === id);
      if (!rev) {
        res.status(404).json({ success: false, message: 'Review not found' });
        return;
      }
      rev.isApproved = isApproved;
      demoStore.save();
      res.json({ success: true, data: rev });
      return;
    }
    const updated = await Review.findByIdAndUpdate(id, { isApproved }, { new: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

/* Categories, Stores, Gallery, Banners quick read/update */
adminRouter.get('/stores', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().stores });
      return;
    }
    res.json({ success: true, data: await Store.find().lean() });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/gallery', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().gallery });
      return;
    }
    res.json({ success: true, data: await GalleryItem.find().sort({ sortOrder: 1 }).lean() });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/banners', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().banners });
      return;
    }
    res.json({ success: true, data: await Banner.find().lean() });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/categories', requireAdminAuth, async (_req, res, next) => {
  try {
    if (env.APP_MODE === 'demo') {
      res.json({ success: true, data: demoStore.getState().categories });
      return;
    }
    res.json({ success: true, data: await Category.find().sort({ sortOrder: 1 }).lean() });
  } catch (err) {
    next(err);
  }
});
