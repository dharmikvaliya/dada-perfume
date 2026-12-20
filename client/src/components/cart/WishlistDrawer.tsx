import { useQuery } from '@tanstack/react-query';
import { Purchase } from '../products/Purchase';
import { apiFetch } from '../../services/api';
import type { Product } from '../../types';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, X } from 'lucide-react';
import { useBagStore } from '../../store/useBagStore';

export function WishlistDrawer() {
  const { t } = useTranslation();
  const { wishlist, isWishlistOpen, closeWishlist, toggleWishlist } = useBagStore();

  const {data} = useQuery({queryKey:['catalog'],queryFn:()=>apiFetch<{data:Product[]}>('/products'),enabled:isWishlistOpen});
  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t('wishlist.title')}>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={closeWishlist} />
      <aside className="relative w-full max-w-md bg-panel text-ink h-full flex flex-col border-l border-accent/25">
        <div className="flex items-center justify-between px-6 py-5 border-b border-accent/20">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-accent" />
            <h2 className="font-display text-2xl tracking-wide">{t('wishlist.title')}</h2>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            className="p-2 text-ink/70 hover:text-ink"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {wishlist.length === 0 ? (
            <p className="text-sm text-ink/65 text-center py-16">{t('wishlist.empty')}</p>
          ) : (
            wishlist.map((item) => (
              <div key={item.productId} className="flex gap-4 pb-4 border-b border-accent/15">
                <img
                  src={item.primaryImage}
                  alt={item.name}
                  className="w-16 h-20 object-cover border border-accent/20 shrink-0"
                />
                <div className="flex-1">
                  <Link
                    to={`/products/${item.slug}`}
                    onClick={closeWishlist}
                    className="font-display text-lg hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <div className="mt-3 space-y-3">
                    {data?.data.filter(p=>p._id===item.productId).map(p=>
                      <Purchase key={p._id} product={p} moving />)}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      className="text-xs text-subtle hover:text-red-400"
                    >
                      {t('wishlist.remove')}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
