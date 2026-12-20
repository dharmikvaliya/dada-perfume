import { describe, expect, it } from 'vitest';
import { buildBagWhatsAppUrl, formatPaiseToINR } from './whatsapp';

describe('WhatsApp & Currency Helpers', () => {
  it('never formats null or zero paise as ₹0', () => {
    expect(formatPaiseToINR(null)).toBeNull();
    expect(formatPaiseToINR(0)).toBeNull();
    expect(formatPaiseToINR(125000)).toContain('1,250');
  });

  it('builds encoded Gujarati WhatsApp URL with greeting and PIN code', () => {
    const url = buildBagWhatsAppUrl({
      items: [{ name: 'Dubai Night', quantity: 2, pricePaise: null }],
      language: 'gu',
      pinCode: '395006',
    });
    expect(url.startsWith('https://wa.me/919737913964?text=')).toBe(true);
    const decoded = decodeURIComponent(url.split('text=')[1]);
    expect(decoded).toContain('જય કષ્ટભંજન દેવ');
    expect(decoded).toContain('Dubai Night');
    expect(decoded).toContain('395006');
  });

  it('builds encoded English and Hindi WhatsApp URLs', () => {
    const enUrl = buildBagWhatsAppUrl({
      items: [{ name: 'AD Special', quantity: 1 }],
      language: 'en',
    });
    expect(decodeURIComponent(enUrl)).toContain('AD Special');

    const hiUrl = buildBagWhatsAppUrl({
      items: [{ name: 'Imagination', quantity: 1 }],
      language: 'hi',
    });
    expect(decodeURIComponent(hiUrl)).toContain('जय कष्टभंजन देव');
  });
});

it('calculates a multi-size draft in every language',()=>{
  for (const language of ['en','gu','hi'] as const) {
    const url=buildBagWhatsAppUrl({language,pinCode:'395006',items:[
      {name:'AD Special',variantLabel:'60 ml',pricePaise:69900,quantity:1},
      {name:'Dubai Night',variantLabel:'100 ml',pricePaise:119900,quantity:2},
    ]});
    const text=new URL(url).searchParams.get('text');
    for(const value of ['₹3,097','₹2,398','60 ml','100 ml','395006'])expect(text).toContain(value);
  }
});
