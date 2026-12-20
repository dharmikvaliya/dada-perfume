import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function StoryPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-[#F8F5EF] text-[#12100F] min-h-screen pt-28 pb-24">
      <div className="container-luxury space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[#531C24]">{t('story.kicker')}</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#0B0B0B] indic-safe">{t('story.heading')}</h1>
          <p className="text-sm text-[#E58A26] font-medium indic-safe">{t('story.greeting')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-base text-[#12100F]/80 leading-relaxed">
            <p className="indic-safe">{t('story.body1')}</p>
            <p className="indic-safe">{t('story.body2')}</p>
            <div className="p-6 bg-white border border-[#12100F]/12 space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#531C24]">Personal Service</p>
              <p className="text-sm text-[#12100F]/80">
                Primary Contact: <strong>Ashish Dhola</strong> ·{' '}
                <a href="tel:+919737913964" className="text-[#531C24] underline">
                  +91 97379 13964
                </a>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/collection"
                className="px-7 py-3.5 bg-[#0B0B0B] text-[#F8F5EF] text-xs uppercase tracking-[0.18em] hover:bg-[#531C24]"
              >
                {t('hero.ctaPrimary')}
              </Link>
              <Link
                to="/visit-us"
                className="px-7 py-3.5 border border-[#0B0B0B] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] hover:bg-[#0B0B0B] hover:text-[#F8F5EF]"
              >
                {t('nav.visit')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/assets/hero/hero-main.jpg"
              alt="Dada Perfume"
              className="w-full aspect-[3/4] object-cover border border-[#12100F]/15"
            />
            <img
              src="/assets/products/ad-special/main.jpg"
              alt="Dada Perfume AD Special concept bottle"
              className="w-full aspect-[3/4] object-cover border border-[#12100F]/15 mt-8"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
