import { Purchase, Price } from './Purchase';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Eye, Heart } from 'lucide-react';
import { useBagStore } from '../../store/useBagStore';
import type { AppLanguage, Product } from '../../types';


interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  whatsappNumber?: string;
}

export function ProductCard({ product, onQuickView, whatsappNumber }: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const toggleWishlist = useBagStore((s) => s.toggleWishlist);
  const isInWishlist = useBagStore((s) => s.isInWishlist(product._id));

  const lang = (i18n.language || 'en') as AppLanguage;
  const desc =
    lang === 'gu' && product.shortDescriptionGu
      ? product.shortDescriptionGu
      : lang === 'hi' && product.shortDescriptionHi
        ? product.shortDescriptionHi
        : product.shortDescription;

  return (
    <article
      className="group flex flex-col bg-panel border border-accent/18 hover:border-accent/50 transition-colors duration-300"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-canvas">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.primaryImage}
            alt={`${product.name} — Dada Perfume`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-right subtle actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() =>
              toggleWishlist({
                productId: product._id,
                slug: product.slug,
                name: product.name,
                primaryImage: product.primaryImage,
              })
            }
            aria-pressed={isInWishlist} aria-label={`Save ${product.name} to wishlist`}
            className={`p-2 bg-canvas/80 border border-accent/25 transition-colors ${
              isInWishlist ? 'text-accent' : 'text-ink/80 hover:text-accent'
            }`}
          >
            <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-accent' : ''}`} />
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="p-2 bg-canvas/80 border border-accent/25 text-ink/80 hover:text-accent transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>

        {product.isConceptImage && (
          <span className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-canvas/80 text-[10px] uppercase tracking-[0.14em] text-highlight/85 border border-accent/20">
            {t('shop.concept')}
          </span>
        )}
      </div>

      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <Link to={`/products/${product.slug}`} className="font-display text-2xl text-ink hover:text-highlight">
              {product.name}
            </Link>
            <span className="text-xs text-accent whitespace-nowrap">
              <Price product={product} />
            </span>
          </div>
          <p className="text-xs sm:text-sm text-ink/70 leading-relaxed line-clamp-2 indic-safe">
            {desc}
          </p>
        </div>

        <Purchase product={product} whatsappNumber={whatsappNumber} />
      </div>
    </article>
  );
}
