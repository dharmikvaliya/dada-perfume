import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { apiFetch } from '../../services/api';
import type { Product } from '../../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');

  const [term,setTerm]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>setTerm(query.trim()),220);return ()=>clearTimeout(timer)},[query]);
  const { data,isLoading,isError,refetch } = useQuery({
    queryKey: ['search-products', term],
    queryFn: () => apiFetch<{ success: boolean; data: Product[] }>(`/products?search=${encodeURIComponent(term)}`),
    enabled: open,
  });

  if (!open) return null;

  const products = data?.data || [];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl bg-panel border border-accent/30 p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-accent/20 pb-3">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-4 h-4 text-accent" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('collection.searchPlaceholder')}
              className="w-full bg-transparent text-ink placeholder:text-subtle focus:outline-none text-sm"
            />
          </div>
          <button type="button" onClick={onClose} className="p-1.5 text-subtle hover:text-ink" aria-label="Close search">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-accent/10">
          {isLoading ? <p>…</p> : isError ? <button onClick={()=>refetch()}>{t('shop.retry')}</button> : products.length === 0 ? (
            <p className="text-sm text-subtle py-6 text-center">{t('collection.noResults')}</p>
          ) : (
            products.map((p) => (
              <Link
                key={p._id}
                to={`/products/${p.slug}`}
                onClick={onClose}
                className="flex items-center gap-4 py-3 hover:bg-accent/5 px-2 transition-colors"
              >
                <img src={p.primaryImage} alt={p.name} className="w-12 h-14 object-cover border border-accent/20" />
                <div>
                  <p className="font-display text-lg text-ink">{p.name}</p>
                  <p className="text-xs text-subtle line-clamp-1">{p.shortDescription}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
