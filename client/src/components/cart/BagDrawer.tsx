import { useQuery } from '@tanstack/react-query';
import { limit } from '../products/Purchase';
import { apiFetch } from '../../services/api';
import type { Product } from '../../types';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useBagStore } from '../../store/useBagStore';
import type { AppLanguage } from '../../types';
import { buildBagWhatsAppUrl, formatPaiseToINR } from '../../utils/whatsapp';

interface BagDrawerProps {
  whatsappNumber?: string;
}

export function BagDrawer({ whatsappNumber }: BagDrawerProps) {
  const { t, i18n } = useTranslation();
  const [pinCode, setPinCode] = useState('');
  const { items, isBagOpen, closeBag, updateQuantity, removeItem, clearBag } = useBagStore();

  const {data,isError,isFetching} = useQuery({queryKey:['catalog'],queryFn:()=>apiFetch<{data:Product[]}>('/products'),enabled:isBagOpen,staleTime:0});
  useEffect(()=>{if(!items.length)setPinCode('')},[items.length]);
  useEffect(()=>{
    if (!isBagOpen || !data) return;
    const refreshed = items.map(i=>{
      const product = data.data.find(p=>p._id===i.productId);
      const variant = product?.variants.find(v=>v.id===i.variantId);
      if (!variant || !product) return {...i,maxStock:0};
      return {...i,maxStock:limit(variant),pricePaise:variant.pricePaise,variantLabel:variant.label,
        name:product.name,slug:product.slug,primaryImage:product.primaryImage};
    });
    if(JSON.stringify(items)!==JSON.stringify(refreshed)) useBagStore.setState({items:refreshed});
  },[data,items,isBagOpen]);
  const invalidPin = !!pinCode && !/^\d{6}$/.test(pinCode);
  const stale = items.some(i=>i.quantity>i.maxStock);
  if (!isBagOpen) return null;

  const hasUnknownPrice = items.some((i) => typeof i.pricePaise !== 'number' || i.pricePaise <= 0);
  const totalPaise = items.reduce((sum, i) => sum + (i.pricePaise || 0) * i.quantity, 0);
  const formattedTotal = !hasUnknownPrice && totalPaise > 0 ? formatPaiseToINR(totalPaise) : null;

  const waUrl = buildBagWhatsAppUrl({
    items: items.map((i) => ({
      name: i.name,
      variantLabel: i.variantLabel,
      quantity: i.quantity,
      pricePaise: i.pricePaise,
    })),
    language: (i18n.language || 'en') as AppLanguage,
    pinCode,
    whatsappNumber,
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t('bag.title')}>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={closeBag} />
      <aside className="relative w-full max-w-md bg-panel text-ink h-full flex flex-col border-l border-accent/25 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-accent/20">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-accent" />
            <h2 className="font-display text-2xl tracking-wide">{t('bag.title')}</h2>
          </div>
          <button
            type="button"
            onClick={closeBag}
            className="p-2 text-ink/70 hover:text-ink"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <p className="font-display text-2xl text-highlight">{t('bag.emptyTitle')}</p>
              <p className="text-sm text-ink/65">{t('bag.emptyBody')}</p>
              <Link
                to="/collection"
                onClick={closeBag}
                className="inline-block px-6 py-2.5 border border-accent text-accent text-xs uppercase tracking-[0.18em] hover:bg-accent hover:text-on-accent transition-colors"
              >
                {t('bag.continue')}
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const unitPrice = formatPaiseToINR(item.pricePaise);
              return (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4 pb-4 border-b border-accent/15"
                >
                  <img
                    src={item.primaryImage}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-canvas border border-accent/20 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/products/${item.slug}`}
                        onClick={closeBag}
                        className="font-display text-lg text-ink hover:text-accent truncate"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="text-subtle hover:text-red-400 p-1"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-accent mt-0.5">{item.variantLabel}</p>
                    <p className="text-xs text-ink/70 mt-1">
                      {unitPrice ? unitPrice : t('collection.priceOnRequest')}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-accent/30">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="p-1.5 hover:bg-accent/15"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="p-1.5 hover:bg-accent/15"
                          disabled={item.quantity>=item.maxStock} aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-accent/20 bg-canvas space-y-4">
            <div>
              <label htmlFor="bag-pin" className="block text-xs uppercase tracking-wider text-accent mb-1.5">
                {t('bag.pinLabel')}
              </label>
              <input
                id="bag-pin"
                type="text"
                inputMode="numeric"
                aria-invalid={invalidPin}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                placeholder={t('bag.pinPlaceholder')}
                className="w-full px-3 py-2 bg-panel border border-accent/30 text-sm text-ink focus:outline-none focus:border-accent"
              />
            </div>

            {invalidPin && <p role="alert">{t('shop.pin')}</p>}
            {stale && <p role="alert">{t('shop.stale')}</p>}
            {isError && <p role="alert">{t('shop.retry')}</p>}
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/75">{t('bag.totalLabel')}</span>
              <span className="font-medium text-highlight">
                {formattedTotal ? formattedTotal : t('bag.requestTotal')}
              </span>
            </div>

            <a
              href={invalidPin || stale || !data || isError || isFetching ? undefined : waUrl} aria-disabled={invalidPin || stale || !data || isError || isFetching}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3.5 text-center bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              {t('bag.sendWhatsApp')}
            </a>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={clearBag}
                className="text-xs text-subtle hover:text-ink underline"
              >
                {t('bag.clear')}
              </button>
              <p className="text-[11px] text-subtle text-right">{t('bag.disclaimer')}</p>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
