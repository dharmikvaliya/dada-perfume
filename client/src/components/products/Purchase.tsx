import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product, ProductVariant, AppLanguage } from '../../types';
import { useBagStore } from '../../store/useBagStore';
import { buildBagWhatsAppUrl, formatPaiseToINR } from '../../utils/whatsapp';

export function limit(v: ProductVariant) {
  return !v.isAvailable ? 0 : v.stockKnown === false ? 20 : v.stock;
}

export function Price({product}: {product:Product}) {
  const { t } = useTranslation();
  const prices = product.variants.filter(limit).map(v => v.pricePaise || 0).filter(Boolean);
  return <>{prices.length ? (prices.length > 1 ? t('shop.from') + ' ' : '') + formatPaiseToINR(Math.min(...prices)) : t('collection.priceOnRequest')}</>;
}

export function Purchase({product, whatsappNumber, onAdded, detail=false, moving=false}: {
  product: Product; whatsappNumber?: string; onAdded?: () => void; detail?: boolean; moving?: boolean;
}) {
  const {t,i18n} = useTranslation();
  const [id,select] = useState('');
  const [qty,setQty] = useState(1);
  const {items,addItem,wishlist,toggleWishlist} = useBagStore();
  const variants = product.variants;
  const v = variants.length === 1 ? variants[0] : variants.find(x => x.id===id);
  const max = v ? limit(v) : 0;
  const inBag = items.find(i=>i.productId===product._id && i.variantId===v?.id)?.quantity || 0;
  const available = variants.some(limit);
  const url = v && max ? buildBagWhatsAppUrl({
    items:[{name:product.name,variantLabel:v.label,quantity:qty,pricePaise:v.pricePaise}],
    language:i18n.language as AppLanguage,whatsappNumber,
  }) : undefined;
  function add(){
    if(!v || qty+inBag>max) return;
    addItem({productId:product._id,slug:product.slug,name:product.name,primaryImage:product.primaryImage,
      variantId:v.id,variantLabel:v.label,pricePaise:v.pricePaise,maxStock:max},qty);
    const saved = wishlist.find(w=>w.productId===product._id);
    if(moving && saved) toggleWishlist(saved);
    onAdded?.();
  }
  return <div className="purchase space-y-3">
    {variants.length>1 && <fieldset>
      <legend className="text-xs text-highlight mb-2">{t('shop.size')}</legend>
      <div className="flex flex-wrap gap-2">{variants.map(opt=>
        <button key={opt.id} type="button" className="size-option" disabled={!limit(opt)}
          aria-pressed={v?.id===opt.id} onClick={()=>{select(opt.id);setQty(1)}}>
          {opt.label} · {formatPaiseToINR(opt.pricePaise)||t('collection.priceOnRequest')}
        </button>)}</div>
    </fieldset>}
    {variants.length===1 && v?.label && <p>{v.label}</p>}
    {v && detail && <div className="flex items-center gap-4">
      <button type="button" aria-label="Decrease quantity" disabled={qty<=1} onClick={()=>setQty(qty-1)}>−</button>
      <span>{qty}</span>
      <button type="button" aria-label="Increase quantity" disabled={qty>=max} onClick={()=>setQty(qty+1)}>+</button>
      <strong aria-live="polite">{formatPaiseToINR((v.pricePaise||0)*qty)}</strong>
    </div>}
    {!available && <p role="status">{t('shop.unavailable')}</p>}
    {!!max && inBag+qty>max && <p role="status">{t('shop.limit')}</p>}
    <div className="purchase-actions">
      <button type="button" disabled={!max || qty+inBag>max} onClick={add}>
        {moving?t('wishlist.moveToBag'):t('collection.addToBag')}
      </button>
      {!moving && <a href={url} aria-disabled={!url} target="_blank" rel="noopener noreferrer">{t('collection.askOnWhatsApp')}</a>}
    </div>
  </div>
}
