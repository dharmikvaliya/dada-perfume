import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { ArrowRight, Check, Copy, MapPin, Phone, Sparkles } from 'lucide-react';
import { apiFetch } from '../services/api';
import type {
  AppLanguage,
  Banner,
  CategoryItem,
  GalleryItem,
  Product,
  ReviewItem,
  StoreBranch,
  WebsiteSettings,
} from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { QuickViewModal } from '../components/products/QuickViewModal';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface HomePageProps {
  settings?: WebsiteSettings;
  banners?: Banner[];
}

export function HomePage({ settings, banners }: HomePageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en') as AppLanguage;
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: productsRes, isLoading: productsLoading, isError: failed, refetch } = useQuery({
    queryKey: ['catalog'],
    queryFn: () => apiFetch<{ success: boolean; data: Product[] }>('/products'),
  });

  const { data: storesRes } = useQuery({
    queryKey: ['stores'],
    queryFn: () => apiFetch<{ success: boolean; data: StoreBranch[] }>('/stores'),
  });

  const { data: galleryRes } = useQuery({
    queryKey: ['gallery'],
    queryFn: () => apiFetch<{ success: boolean; data: GalleryItem[] }>('/gallery'),
  });

  const { data: categoriesRes } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiFetch<{ success: boolean; data: CategoryItem[] }>('/categories'),
  });

  const { data: reviewsRes } = useQuery({
    queryKey: ['reviews'],
    queryFn: () => apiFetch<{ success: boolean; data: ReviewItem[] }>('/reviews'),
  });

  const products = productsRes?.data || [];
  const stores = storesRes?.data || [];
  const gallery = galleryRes?.data.filter(g=>!g.isConceptOrPrivatePreview) || [];
  const categories = categoriesRes?.data || [];
  const reviews = reviewsRes?.data || [];
  const heroBanner = banners?.find((b) => b.key === 'hero');

  const handleCopy = async (id: string, text: string) => {
    try { await navigator.clipboard.writeText(text); } catch { window.prompt(t("stores.copyAddress"),text); return; }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div>
      <section className="surat-hero">
        <picture>
          {heroBanner?.mobileImageUrl && <source media="(max-width: 700px)" srcSet={heroBanner.mobileImageUrl} />}
          <img fetchPriority="high" src={heroBanner?.imageUrl || '/assets/hero/hero-main.jpg'} alt="" />
        </picture>
        <div className="container-luxury">
          <p className="text-xs tracking-[.32em] text-highlight">{t('hero.kicker')}</p>
          <h1>{t('shop.title')} <em>{t('shop.place')}</em></h1>
          <p className="max-w-sm text-ink">{t('hero.subheadline')}</p>
          <div className="flex flex-wrap gap-3 mt-6 items-center">
            <Link to="/collection" className="inline-flex items-center gap-3 bg-[#e5c48c] hover:bg-[#f5dbac] text-black px-5 py-3 text-sm font-semibold">{t('hero.ctaPrimary')}<ArrowRight size={16}/></Link>
            <a target="_blank" rel="noopener noreferrer" className="text-sm px-2 py-2 border-b border-[#e5c48c]" href={buildGeneralWhatsAppUrl({language:lang,whatsappNumber:settings?.whatsappNumber})}>{t('collection.askOnWhatsApp')}</a>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE COLLECTION (#12100F) */}
      <section className="bg-panel text-ink py-20 md:py-28 border-t border-accent/15">
        <div className="container-luxury space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">{t('collection.kicker')}</p>
              <h2 className="font-display text-3xl md:text-5xl text-ink indic-safe">
                {t('collection.heading')}
              </h2>
            </div>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-[0.18em] text-accent hover:text-highlight inline-flex items-center gap-2"
            >
              <span>{t('collection.viewAll')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {failed ? <button onClick={()=>refetch()}>{t('shop.retry')}</button> : productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div key={n} className="aspect-[3/4] bg-canvas animate-pulse border border-accent/10" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {products.filter(p=>p.isFeatured).slice(0, 3).map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                  whatsappNumber={settings?.whatsappNumber}
                />
              ))}
            </div>
          )}

          <p className="text-xs text-subtle border-t border-accent/10 pt-5 indic-safe">
            {t('collection.conceptNote')}
          </p>
        </div>
      </section>

      {/* 3. SHOP BY FRAGRANCE — WARM IVORY (#F8F5EF) */}
      <section className="bg-[#F8F5EF] text-[#12100F] py-20 md:py-24">
        <div className="container-luxury space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('categories.kicker')}</p>
            <h2 className="font-display text-3xl md:text-5xl text-[#0B0B0B] indic-safe">
              {t('categories.heading')}
            </h2>
            <p className="text-sm md:text-base text-[#766D62] indic-safe">{t('categories.subtitle')}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => {
              const label =
                lang === 'gu' && cat.nameGu ? cat.nameGu : lang === 'hi' && cat.nameHi ? cat.nameHi : cat.name;
              return (
                <a
                  key={cat._id}
                  href={buildGeneralWhatsAppUrl({
                    language: lang,
                    contextMessage: `Preference: ${label} fragrances`,
                    whatsappNumber: settings?.whatsappNumber,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-white/70 hover:bg-[#0B0B0B] hover:text-[#F8F5EF] border border-[#12100F]/12 transition-colors duration-200 flex flex-col justify-between min-h-[112px]"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#766D62] group-hover:text-[#C6A66B]">
                    {t('nav.whatsapp') } ↗
                  </span>
                  <span className="font-display text-2xl indic-safe">{label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FRAGRANCE QUIZ BANNER (#24160F) */}
      <section className="bg-band text-ink py-16 md:py-24 border-y border-accent/20">
        <div className="container-luxury flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-highlight">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>{t('quiz.kicker')}</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl indic-safe">{t('quiz.heading')}</h2>
          </div>
          <Link
            to="/quiz"
            className="px-8 py-4 bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em] transition-colors shrink-0"
          >
            {t('hero.ctaSecondary')}
          </Link>
        </div>
      </section>

      {/* 5. BRAND STORY — WARM IVORY (#F8F5EF) */}
      <section className="bg-[#F8F5EF] text-[#12100F] py-20 md:py-28">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#12100F]/15 bg-[#12100F]">
              <img
                src="/assets/hero/hero-main.jpg"
                alt="Dada Perfume"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('story.kicker')}</p>
            <h2 className="font-display text-3xl md:text-5xl text-[#0B0B0B] indic-safe">
              {t('story.heading')}
            </h2>
            <p className="text-sm text-[#E58A26] font-medium indic-safe">{t('story.greeting')}</p>
            <p className="text-sm md:text-base text-[#12100F]/80 leading-relaxed indic-safe">
              {t('story.body1')}
            </p>
            <p className="text-sm md:text-base text-[#12100F]/80 leading-relaxed indic-safe">
              {t('story.body2')}
            </p>
            <div className="pt-2">
              <Link
                to="/story"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#0B0B0B] border-b border-[#0B0B0B] pb-1 hover:text-[#531C24] hover:border-[#531C24]"
              >
                <span>{t('nav.story')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {gallery.length>0 && <>
      {/* 6. INSIDE DADA PERFUME (INSTAGRAM) — DARK (#12100F) */}
      <section className="bg-panel text-ink py-20 md:py-24">
        <div className="container-luxury space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">{t('instagram.kicker')}</p>
              <h2 className="font-display text-3xl md:text-4xl indic-safe">{t('instagram.heading')}</h2>
            </div>
            <a
              href={settings?.instagramUrl || 'https://www.instagram.com/dada_perfume_surat/'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.18em] text-accent hover:text-highlight"
            >
              {t('instagram.follow')} ({settings?.instagramHandle || '@dada_perfume_surat'}) →
            </a>
          </div>

          <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto pb-2 md:pb-0 snap-x">
            {gallery.map((item) => (
              <a
                key={item._id}
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[210px] md:min-w-0 snap-start group block bg-canvas border border-accent/15 hover:border-accent/45 transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs text-ink indic-safe">
                    {lang === 'gu' && item.titleGu ? item.titleGu : item.title}
                  </p>
                  <p className="text-[11px] text-subtle mt-0.5">{item.handle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      </>}
      {/* 7. CUSTOMER TESTIMONIALS — ONLY SHOWN IF GENUINE APPROVED REVIEWS EXIST */}
      {reviews.length > 0 && (
        <section className="bg-canvas text-ink py-20 border-t border-accent/15">
          <div className="container-luxury space-y-10">
            <h2 className="font-display text-3xl md:text-4xl">Client Words</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <blockquote key={rev._id} className="p-6 bg-panel border border-accent/20 space-y-3">
                  <p className="text-sm text-ink/85 leading-relaxed">“{rev.reviewText}”</p>
                  <footer className="text-xs text-accent">
                    {rev.customerName} · {rev.productName}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. STORES & FAQ — WARM IVORY (#F8F5EF) */}
      <section className="bg-[#F8F5EF] text-[#12100F] py-20 md:py-28">
        <div className="container-luxury space-y-20">
          {/* Stores */}
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('stores.kicker')}</p>
                <h2 className="font-display text-3xl md:text-5xl text-[#0B0B0B] indic-safe">
                  {t('stores.heading')}
                </h2>
              </div>
              <a
                href={buildGeneralWhatsAppUrl({ language: lang, whatsappNumber: settings?.whatsappNumber })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#0B0B0B] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] hover:bg-[#531C24] transition-colors self-start"
              >
                {t('stores.chat')}
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stores.map((store) => {
                const branch = lang === 'gu' && store.branchNameGu ? store.branchNameGu : store.branchName;
                const address = lang === 'gu' && store.addressGu ? store.addressGu : store.address;
                return (
                  <article key={store._id} className="p-7 bg-white border border-[#12100F]/12 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#531C24]">{store.name}</p>
                        <h3 className="font-display text-2xl text-[#0B0B0B] mt-1 indic-safe">{branch}</h3>
                      </div>
                      <MapPin className="w-5 h-5 text-[#C6A66B] shrink-0" />
                    </div>
                    <p className="text-sm text-[#12100F]/80 select-all indic-safe">{address}</p>
                    <p className="text-xs text-[#766D62] indic-safe">
                      {lang === 'gu' && store.hoursGu ? store.hoursGu : store.hours}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={store.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-[#0B0B0B] text-[#F8F5EF] text-xs uppercase tracking-wider hover:bg-[#531C24]"
                      >
                        {t('stores.directions')}
                      </a>
                      <a
                        href={`tel:${store.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#12100F]/20 text-xs uppercase tracking-wider hover:border-[#0B0B0B]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{store.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(store._id, lang==='gu' && store.addressGu ? store.addressGu : store.address)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#766D62] hover:text-[#0B0B0B]"
                      >
                        {copiedId === store._id ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === store._id ? t('stores.copied') : t('stores.copyAddress')}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 border-t border-[#12100F]/12">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('faq.kicker')}</p>
              <h2 className="font-display text-3xl md:text-4xl text-[#0B0B0B] indic-safe">{t('faq.heading')}</h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#12100F]/12">
              {[1, 2, 3, 4].map((num) => (
                <details key={num} open={num === 1} className="py-4 group">
                  <summary className="cursor-pointer font-medium text-base text-[#0B0B0B] list-none flex items-center justify-between indic-safe">
                    <span>{t(`faq.q${num}`)}</span>
                    <span className="text-[#C6A66B] text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-2.5 text-sm text-[#12100F]/75 leading-relaxed indic-safe">
                    {t(`faq.a${num}`)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        whatsappNumber={settings?.whatsappNumber}
      />
    </div>
  );
}
