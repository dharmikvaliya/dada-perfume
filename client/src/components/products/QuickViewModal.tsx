import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { Purchase, Price } from './Purchase';
import type { AppLanguage, Product } from '../../types';


interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  whatsappNumber?: string;
}

export function QuickViewModal({ product, onClose, whatsappNumber }: QuickViewModalProps) {
  const { t, i18n } = useTranslation();


  if (!product) return null;

  const lang = (i18n.language || 'en') as AppLanguage;



  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl bg-panel border border-accent/30 grid grid-cols-1 md:grid-cols-2 overflow-y-auto max-h-[92dvh] relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-canvas/80 text-ink hover:text-accent"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        <img
          src={product.primaryImage}
          alt={product.name}
          className="w-full h-48 md:h-full object-contain bg-canvas"
        />

        <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-accent">DADA PERFUME · SURAT</p>
            <h3 className="font-display text-3xl text-ink">{product.name}</h3>
            <p className="text-sm text-highlight"><Price product={product} /></p>
            <p className="text-sm text-ink/75 leading-relaxed indic-safe">
              {lang === 'gu' && product.shortDescriptionGu
                ? product.shortDescriptionGu
                : lang === 'hi' && product.shortDescriptionHi
                  ? product.shortDescriptionHi
                  : product.shortDescription}
            </p>
          </div>

          <Purchase key={product._id} product={product} whatsappNumber={whatsappNumber} onAdded={onClose} />
          <Link className="underline" to={`/products/${product.slug}`} onClick={onClose}>{t('collection.viewDetails')}</Link>
        </div>
      </div>
    </div>
  );
}
