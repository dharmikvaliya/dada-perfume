import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { WebsiteSettings } from '../../types';

interface FooterProps {
  settings?: WebsiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const { t } = useTranslation();
  const showCredit = settings?.showAxtrevaCredit !== false;

  return (
    <footer className="bg-canvas border-t border-accent/20 text-ink">
      <div className="container-luxury py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-accent/15">
          <div className="md:col-span-4 space-y-4">
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.24em] text-ink">DADA</span>
              <span className="text-[10px] tracking-[0.44em] text-accent uppercase mt-1">
                PERFUME · SURAT
              </span>
            </div>
            <p className="text-sm text-ink/65 max-w-sm leading-relaxed">
              {t('hero.subheadline')}
            </p>
            <p className="text-xs text-[#E58A26]/90 tracking-wide indic-safe">
              જય કષ્ટભંજન દેવ
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-accent">{t('nav.collection')}</h3>
            <ul className="space-y-2 text-sm text-ink/75">
              <li><Link to="/collection" className="hover:text-highlight transition-colors">{t('nav.collection')}</Link></li>
              <li><Link to="/quiz" className="hover:text-highlight transition-colors">{t('nav.quiz')}</Link></li>
              <li><Link to="/story" className="hover:text-highlight transition-colors">{t('nav.story')}</Link></li>
              <li><Link to="/visit-us" className="hover:text-highlight transition-colors">{t('nav.visit')}</Link></li>
              <li><Link to="/contact" className="hover:text-highlight transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-accent">{t('stores.heading')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-ink/75 leading-relaxed">
              <div>
                <p className="text-ink font-medium mb-1">Mota Varachha</p>
                <p>Shop No. 96, Bhakti Nandan Sector 4, Surat</p>
                <a href="tel:+919737913964" className="text-accent hover:underline block mt-1">
                  +91 97379 13964
                </a>
              </div>
              <div>
                <p className="text-ink font-medium mb-1">Katargam</p>
                <p>Shop No. 1, Ashirvad Complex, Narayan Nagar Circle, Surat</p>
                <a href="tel:+919624128344" className="text-accent hover:underline block mt-1">
                  +91 96241 28344
                </a>
              </div>
            </div>
            <div className="pt-2">
              <a
                href={settings?.instagramUrl || 'https://www.instagram.com/dada_perfume_surat/'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-[0.14em] uppercase text-accent hover:text-highlight"
              >
                {settings?.instagramHandle || '@dada_perfume_surat'} →
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-subtle">
          <p>© {new Date().getFullYear()} DADA PERFUME, Surat. All rights reserved.</p>
          <div className="flex items-center gap-5">
            
            {showCredit && (
              <a
                href="https://axtreva.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Designed &amp; Developed by <span className="text-ink/75">AXTREVA</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
