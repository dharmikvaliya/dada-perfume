import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { apiFetch } from '../services/api';
import type { AppLanguage, WebsiteSettings } from '../types';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().trim().regex(/^(?=(?:\D*\d){8,15}\D*$)\+?[\d -]{8,18}$/, 'Enter a valid phone number'),
  enquiryType: z.enum(['product', 'courier', 'wholesale', 'gift', 'general']),
  preferredFragrance: z.string().optional(),
  pinCode: z.string().regex(/^(\d{6})?$/, 'PIN code must be 6 digits').optional(),
  message: z.string().trim().min(5, 'Please enter a short message'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactPageProps {
  settings?: WebsiteSettings;
}

export function ContactPage({ settings }: ContactPageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en') as AppLanguage;
  const [serverFeedback, setServerFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { enquiryType: 'product' },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerFeedback(null);
    try {
      const res = await apiFetch<{ success: boolean; message: string; mode?: string }>('/enquiries', {
        method: 'POST',
        body: JSON.stringify({ ...values, source: 'contact_form' }),
      });
      setServerFeedback({ type: 'ok', text: res.mode==='demo'?t('forms.saved'):res.message });
      reset();
    } catch (err) {
      setServerFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not submit enquiry. Please try WhatsApp.',
      });
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen pt-28 pb-24">
      <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">{t('contact.kicker')}</p>
          <h1 className="font-display text-4xl md:text-5xl indic-safe">{t('contact.heading')}</h1>
          <p className="text-sm text-ink/75 leading-relaxed">
            {t('hero.subheadline')}
          </p>
          <a
            href={buildGeneralWhatsAppUrl({ language: lang, whatsappNumber: settings?.whatsappNumber })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-7 py-3.5 bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em]"
          >
            {t('stores.chat')}
          </a>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-7 bg-panel border border-accent/25 p-6 md:p-10 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.name')}</label>
              <input
                id="name" {...register('name')}
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{t('forms.nameError')}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.phone')}</label>
              <input
                id="phone" {...register('phone')}
                placeholder="+91 98..."
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
              {errors.phone && <p className="text-xs text-red-400 mt-1">{t('forms.phoneError')}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="enquiryType" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.type')}</label>
              <select
                id="enquiryType" {...register('enquiryType')}
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              >
                <option value="product">{t('forms.product')}</option>
                <option value="courier">{t('forms.courier')}</option>
                <option value="gift">{t('forms.gift')}</option>
                <option value="wholesale">{t('forms.wholesale')}</option>
                <option value="general">{t('forms.general')}</option>
              </select>
            </div>

            <div>
              <label htmlFor="preferredFragrance" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.fragrance')}</label>
              <input
                id="preferredFragrance" {...register('preferredFragrance')}
                placeholder="AD Special / Dubai Night"
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
            </div>

            <div>
              <label htmlFor="pinCode" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.pin')}</label>
              <input
                id="pinCode" {...register('pinCode')}
                maxLength={6}
                placeholder="395006"
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
              {errors.pinCode && <p className="text-xs text-red-400 mt-1">{t('forms.pinCodeError')}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-wider text-accent mb-1.5">{t('contact.message')}</label>
            <textarea
              id="message" {...register('message')}
              rows={4}
              className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
            />
            {errors.message && <p className="text-xs text-red-400 mt-1">{t('forms.messageError')}</p>}
          </div>

          {serverFeedback && (
            <div
              className={`p-3.5 text-xs border ${
                serverFeedback.type === 'ok'
                  ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                  : 'border-red-500/40 bg-red-950/30 text-red-200'
              }`}
            >
              {serverFeedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3.5 bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em] disabled:opacity-50"
          >
            {isSubmitting ? t('contact.submitting') : t('contact.submit')}
          </button>
        </form>
      </div>
    </div>
  );
}
