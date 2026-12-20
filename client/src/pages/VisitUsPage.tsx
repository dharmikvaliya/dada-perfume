import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Check, Copy, MapPin, Phone } from 'lucide-react';
import { apiFetch } from '../services/api';
import type { AppLanguage, StoreBranch, WebsiteSettings } from '../types';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface VisitUsPageProps {
  settings?: WebsiteSettings;
}

export function VisitUsPage({ settings }: VisitUsPageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en') as AppLanguage;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data, isError, refetch } = useQuery({
    queryKey: ['stores-page'],
    queryFn: () => apiFetch<{ success: boolean; data: StoreBranch[] }>('/stores'),
  });

  const stores = data?.data || [];

  const handleCopy = async (id: string, text: string) => {
    try { await navigator.clipboard.writeText(text); } catch { window.prompt(t("stores.copyAddress"),text); return; }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#F8F5EF] text-[#12100F] min-h-screen pt-28 pb-24">
      <div className="container-luxury space-y-12">
        <div className="space-y-2 border-b border-[#12100F]/12 pb-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('stores.kicker')}</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#0B0B0B] indic-safe">{t('stores.heading')}</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {isError && <button onClick={()=>refetch()}>{t('shop.retry')}</button>}
          {stores.map((store) => (
            <article key={store._id} className="bg-white border border-[#12100F]/12 overflow-hidden flex flex-col">
              {store.image && (
                <img src={store.image} alt={store.branchName} className="w-full h-56 object-cover" />
              )}
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#531C24]">{store.name}</p>
                      <h2 className="font-display text-3xl text-[#0B0B0B] mt-1 indic-safe">
                        {lang === 'gu' && store.branchNameGu ? store.branchNameGu : store.branchName}
                      </h2>
                    </div>
                    <MapPin className="w-5 h-5 text-[#C6A66B]" />
                  </div>
                  <p className="text-sm text-[#12100F]/80 select-all indic-safe">
                    {lang === 'gu' && store.addressGu ? store.addressGu : store.address}
                  </p>
                  <p className="text-xs text-[#766D62] indic-safe">
                    {lang === 'gu' && store.hoursGu ? store.hoursGu : store.hours}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#12100F]/10">
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-[#0B0B0B] text-[#F8F5EF] text-xs uppercase tracking-wider hover:bg-[#531C24]"
                  >
                    {t('stores.directions')}
                  </a>
                  <a
                    href={`tel:${store.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#12100F]/20 text-xs uppercase tracking-wider"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{store.phone}</span>
                  </a>
                  <a
                    href={buildGeneralWhatsAppUrl({
                      language: lang,
                      whatsappNumber: store.whatsapp || settings?.whatsappNumber, contextMessage:store.branchName,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 border border-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-wider hover:bg-[#C6A66B]"
                  >
                    {t('nav.whatsapp')}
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
