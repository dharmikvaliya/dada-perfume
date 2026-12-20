import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Heart, Maximize2, Share2, X } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useBagStore } from '../store/useBagStore';
import type { AppLanguage, Product, WebsiteSettings } from '../types';
import { Purchase, Price } from '../components/products/Purchase';

interface ProductDetailPageProps {
  settings?: WebsiteSettings;
}

export function ProductDetailPage({ settings }: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en') as AppLanguage;

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const toggleWishlist = useBagStore((s) => s.toggleWishlist);
  const wishlist = useBagStore((s) => s.wishlist);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => apiFetch<{ success: boolean; data: Product }>(`/products/${slug}`),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="bg-canvas min-h-screen pt-28 pb-20">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-panel animate-pulse" />
          <div className="space-y-4 pt-6">
            <div className="h-10 w-2/3 bg-panel animate-pulse" />
            <div className="h-24 w-full bg-panel animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if(isError && (error as {status?:number})?.status !== 404)
    return <div className="p-32"><button onClick={()=>refetch()}>{t('shop.retry')}</button></div>;
  if (isError || !data?.data) {
    return (
      <div className="bg-canvas text-ink min-h-screen pt-32 pb-24 text-center space-y-5 px-4">
        <h1 className="font-display text-4xl">Fragrance Not Found</h1>
        <p className="text-sm text-subtle">This fragrance may have been archived or moved.</p>
        <Link
          to="/collection"
          className="inline-block px-6 py-3 bg-accent text-on-accent text-xs font-semibold uppercase tracking-wider"
        >
          {t('collection.viewAll')}
        </Link>
      </div>
    );
  }

  const product = data.data;
  const saved = wishlist.some(w=>w.productId===product._id);
  const images = product.gallery.length > 0 ? product.gallery : [product.primaryImage];
  const activeImage = images[selectedImageIdx] || product.primaryImage;


  const description =
    lang === 'gu' && product.detailedDescriptionGu
      ? product.detailedDescriptionGu
      : lang === 'hi' && product.detailedDescriptionHi
        ? product.detailedDescriptionHi
        : product.detailedDescription || product.shortDescription;

  const handleShare = async () => {
    const shareData = { title: `${product.name} | DADA PERFUME`, url: window.location.href };
    if (navigator.share) {
      await navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen pt-24 pb-28">
      <div className="container-luxury space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-subtle">
          <Link to="/" className="hover:text-accent">{t('nav.home')}</Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-accent">{t('nav.collection')}</Link>
          <span>/</span>
          <span className="text-highlight">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:hidden text-3xl font-display">{product.name} · <Price product={product} /></div>
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative mx-auto aspect-[3/4] max-h-[44vh] lg:max-h-none bg-panel border border-accent/20 overflow-hidden group">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                aria-label="Fullscreen image preview"
                className="absolute bottom-3 right-3 p-2.5 bg-canvas/80 border border-accent/30 text-ink hover:text-accent"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              {product.isConceptImage && (
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-canvas/85 text-[10px] uppercase tracking-[0.15em] text-highlight border border-accent/25">
                  {t('shop.concept')}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-20 h-24 overflow-hidden border ${
                      selectedImageIdx === idx ? 'border-accent' : 'border-accent/20 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-6 space-y-7">
            <div className="hidden lg:block space-y-3 border-b border-accent/15 pb-6">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">DADA PERFUME · SURAT</p>
              <h1 className="font-display text-4xl md:text-6xl text-ink">{product.name}</h1>
              <p className="text-lg text-highlight">
                <Price product={product} />
              </p>
            </div>

            <p className="text-sm md:text-base text-ink/80 leading-relaxed indic-safe">
              {description}
            </p>

            <Purchase key={product.slug} product={product} whatsappNumber={settings?.whatsappNumber} detail />
            <div className="flex items-center gap-3">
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
                  className={`p-3 border border-accent/30 ${saved ? 'text-accent' : 'text-ink/80'}`}
                  aria-pressed={saved} aria-label="Toggle wishlist"
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-accent' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="p-3 border border-accent/30 text-ink/80 hover:text-accent"
                  aria-label="Share product"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                {copiedShare && <span className="text-xs text-accent">Link copied</span>}
              </div>

            {/* Conditional Fragrance Pyramid (Only shown when confirmed) */}
            {product.notesConfirmed &&
              (product.topNotes.length > 0 || product.heartNotes.length > 0 || product.baseNotes.length > 0) && (
                <div className="p-6 bg-panel border border-accent/20 space-y-4">
                  <h2 className="font-display text-2xl text-highlight">Fragrance Pyramid</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    {product.topNotes.length > 0 && (
                      <div>
                        <p className="uppercase tracking-wider text-accent mb-1">Top Notes</p>
                        <p className="text-ink/80">{product.topNotes.join(', ')}</p>
                      </div>
                    )}
                    {product.heartNotes.length > 0 && (
                      <div>
                        <p className="uppercase tracking-wider text-accent mb-1">Heart Notes</p>
                        <p className="text-ink/80">{product.heartNotes.join(', ')}</p>
                      </div>
                    )}
                    {product.baseNotes.length > 0 && (
                      <div>
                        <p className="uppercase tracking-wider text-accent mb-1">Base Notes</p>
                        <p className="text-ink/80">{product.baseNotes.join(', ')}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

            <div className="pt-2">
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-subtle hover:text-accent"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Collection</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Preview Modal */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setFullscreenOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            className="absolute top-5 right-5 p-2 text-ink hover:text-accent"
            aria-label="Close fullscreen preview"
          >
            <X className="w-6 h-6" />
          </button>
          <img src={activeImage} alt={product.name} className="max-h-[90vh] max-w-full object-contain" />
        </div>
      )}
    </div>
  );
}
