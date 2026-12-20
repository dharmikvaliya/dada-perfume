import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { afterAll } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const folder=mkdtempSync(join(tmpdir(),'dada-api-test-'));
process.env.DEMO_DATA_DIR=folder;
process.env.APP_MODE='demo';
afterAll(()=>rmSync(folder,{recursive:true,force:true}));
const {createApp}=await import('./app.js');

const app = createApp();

describe('Dada Perfume API (Demo Mode)', () => {
  it('GET /api/health returns demo mode status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.mode).toBe('demo');
    expect(res.body.payment.enabled).toBe(false);
  });

  it('GET /api/products includes the original three perfumes', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    const slugs = res.body.data.map((p: { slug: string }) => p.slug);
    expect(slugs).toContain('ad-special');
    expect(slugs).toContain('dubai-night');
    expect(slugs).toContain('imagination');
  });

  it('GET /api/products/ad-special returns AD Special details', async () => {
    const res = await request(app).get('/api/products/ad-special');
    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('AD Special');
  });

  it('GET /api/stores returns Mota Varachha and Katargam branches', async () => {
    const res = await request(app).get('/api/stores');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(2);
  });

  it('POST /api/enquiries validates phone and message', async () => {
    const bad = await request(app).post('/api/enquiries').send({ name: 'A', phone: '12', message: 'hi' });
    expect(bad.status).toBe(400);

    const good = await request(app).post('/api/enquiries').send({
      name: 'Rohan Patel',
      phone: '+91 9876543210',
      enquiryType: 'courier',
      pinCode: '395006',
      message: 'Please share price for AD Special.',
    });
    expect(good.status).toBe(201);
    expect(good.body.success).toBe(true);
  });

  it('POST /api/fragrance-recommendations returns honest consultation fallback when notes unconfirmed', async () => {
    const res = await request(app).post('/api/fragrance-recommendations').send({
      occasion: 'Evening',
      fragranceStyle: 'Oud',
      intensity: 'Strong',
      shoppingFor: 'Myself',
      budget: 'Flexible',
    });
    expect(res.status).toBe(200);
    expect(res.body.data.consultationRecommended).toBe(true);
  });

  it('GET /api/admin/dashboard rejects unauthenticated requests', async () => {
    const res = await request(app).get('/api/admin/dashboard');
    expect(res.status).toBe(401);
  });
});

describe('Demo shop regressions',()=>{
  it('serves price pairs and native search aliases', async()=>{
    const products=(await request(app).get('/api/products')).body.data;
    expect(products.flatMap((p:{variants:{pricePaise:number}[]})=>p.variants.map(v=>v.pricePaise)).filter(Boolean))
      .toEqual([69900,99900,79900,119900,79900,119900,79900,119900,99900,149900]);
    expect((await request(app).get('/api/products').query({search:'દુબઈ'})).body.data[0].slug).toBe('dubai-night');
  });
  it('rejects partial writes, checks stock and restores a cancelled order once',async()=>{
    const {demoStore}=await import('./services/demoStore.js');
    const {signAdminToken}=await import('./middleware/auth.js');
    const auth='Bearer '+signAdminToken({id:'test',name:'Test',role:'owner',email:'test@example.invalid'});
    const state=demoStore.getState();
    const item={productId:state.products[0]._id,variantId:state.products[0].variants[0].id,quantity:1};
    const stock=()=>demoStore.getState().products[0].variants[0].stock;
    const post=(items:unknown[])=>request(app).post('/api/admin/orders').set('Authorization',auth)
      .send({customerName:'Demo test',customerPhone:'9999999999',items});
    expect((await post([item])).status).toBe(400);
    Object.assign(state.products[0].variants[0],{stockKnown:true,stock:2});
    expect((await post([{...item,overrideUnitPricePaise:0}])).status).toBe(400);
    expect((await post([item,{...item,quantity:2}])).status).toBe(400);
    expect(stock()).toBe(2);
    const created=await post([item]);
    expect(created.status).toBe(201);
    expect(created.body.data.totalPaise).toBe(69900);
    expect(stock()).toBe(1);
    for(let i=0;i<2;i++){
      const cancel=await request(app).patch('/api/admin/orders/'+created.body.data._id)
        .set('Authorization',auth).send({status:'Cancelled'});
      expect(cancel.status).toBe(200);
      expect(stock()).toBe(2);
    }
    const attempts=await Promise.all([post([{...item,quantity:2}]),post([{...item,quantity:2}])]);
    expect(attempts.map(x=>x.status).sort()).toEqual([201,400]);
    expect(stock()).toBe(0);
  });
});
