import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { apiFetch } from '../services/api';
import type { Product, WebsiteSettings } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { QuickViewModal } from '../components/products/QuickViewModal';

interface CollectionPageProps {
  settings?: WebsiteSettings;
}

export function CollectionPage({ settings }: CollectionPageProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [term,setTerm]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>setTerm(search.trim()),220);return ()=>clearTimeout(timer)},[search]);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['collection-products', term],
    queryFn: () =>
      apiFetch<{ success: boolean; data: Product[] }>(`/products?search=${encodeURIComponent(term)}`),
  });

  const products = data?.data || [];

  return (
    <div className="bg-canvas text-ink min-h-screen pt-28 pb-24">
      <div className="container-luxury space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-accent/20 pb-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">{t('collection.kicker')}</p>
            <h1 className="font-display text-4xl md:text-6xl indic-safe">{t('collection.heading')}</h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-accent absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('collection.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 bg-panel border border-accent/30 text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-[3/4] bg-panel animate-pulse border border-accent/10" />
            ))}
          </div>
        ) : isError ? (
          <div className="p-10 bg-panel border border-accent/25 text-center space-y-4">
            <p className="text-sm text-ink/80">Unable to load fragrances right now.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-5 py-2 bg-accent text-on-accent text-xs uppercase tracking-wider font-semibold"
            >
              Retry
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 bg-panel border border-accent/20 text-center space-y-4">
            <p className="text-sm text-ink/75">{t('collection.noResults')}</p>
            <button
              type="button"
              onClick={() => setSearch('')}
              className="px-5 py-2 border border-accent text-accent text-xs uppercase tracking-wider"
            >
              {t('collection.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onQuickView={setQuickView}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickView}
        onClose={() => setQuickView(null)}
        whatsappNumber={settings?.whatsappNumber}
      />
    </div>
  );
}
