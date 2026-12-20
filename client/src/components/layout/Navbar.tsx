import { ThemeSelector } from './ThemeSelector';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useBagStore } from '../../store/useBagStore';
import type { AppLanguage } from '../../types';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface NavbarProps {
  onOpenSearch: () => void;
  whatsappNumber?: string;
}

const LANGS: Array<{ code: AppLanguage; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'gu', label: 'ગુજ' },
  { code: 'hi', label: 'हिं' },
];

export function Navbar({ onOpenSearch, whatsappNumber }: NavbarProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = useBagStore((s) => s.items);
  const wishlist = useBagStore((s) => s.wishlist);
  const openBag = useBagStore((s) => s.openBag);
  const openWishlist = useBagStore((s) => s.openWishlist);

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/collection', label: t('nav.collection') },
    { to: '/quiz', label: t('nav.quiz') },
    { to: '/story', label: t('nav.story') },
    { to: '/visit-us', label: t('nav.visit') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const currentLang = (i18n.language || 'en') as AppLanguage;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || !isHome
          ? 'bg-canvas/95 backdrop-blur-md border-b border-accent/20'
          : 'bg-gradient-to-b from-canvas/85 to-transparent'
      }`}
    >
      <div className="container-luxury shop-header flex items-center justify-between h-16 md:h-20">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="xl:hidden p-2 -ml-2 text-ink hover:text-accent transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex flex-col leading-none group"
          aria-label="DADA PERFUME Home"
        >
          <span className="font-display text-xl md:text-2xl tracking-[0.22em] text-ink group-hover:text-highlight transition-colors">
            DADA
          </span>
          <span className="text-[9px] tracking-[0.42em] text-accent uppercase mt-0.5">
            PERFUME
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-7" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-accent' : 'text-ink/85 hover:text-highlight'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-0 sm:gap-2 2xl:gap-3.5">
          <ThemeSelector />
          {/* Language Switcher */}
          <div
            className="hidden sm:flex items-center border border-accent/25 rounded-sm overflow-hidden"
            role="group"
            aria-label="Language selector"
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => i18n.changeLanguage(l.code)}
                className={`px-2 py-1 text-[11px] tracking-wider transition-colors ${
                  currentLang === l.code
                    ? 'bg-accent text-on-accent font-semibold'
                    : 'text-ink/75 hover:text-ink'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 text-ink/85 hover:text-accent transition-colors"
            aria-label={t('nav.search')}
          >
            <Search className="w-4 h-4 md:w-[18px] md:h-[18px]" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            className="relative p-2 text-ink/85 hover:text-accent transition-colors"
            aria-label={t('nav.wishlist')}
          >
            <Heart className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-accent text-on-accent text-[9px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openBag}
            className="relative flex items-center gap-1.5 px-2.5 py-1.5 border border-accent/30 hover:border-accent text-ink transition-colors"
            aria-label={t('nav.bag')}
          >
            <ShoppingBag className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium tabular-nums">{totalQty}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-canvas border-b border-accent/20 px-5 py-6 space-y-5">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm uppercase tracking-[0.16em] text-ink/90 hover:text-accent py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-accent/15 flex items-center justify-between gap-3">
            <div className="flex items-center border border-accent/25 rounded-sm overflow-hidden">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => i18n.changeLanguage(l.code)}
                  className={`px-3 py-1.5 text-xs ${
                    currentLang === l.code
                      ? 'bg-accent text-on-accent font-semibold'
                      : 'text-ink/80'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <a
              href={buildGeneralWhatsAppUrl({ language: currentLang, whatsappNumber })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-accent text-on-accent text-xs font-semibold uppercase tracking-wider"
            >
              {t('nav.whatsapp')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
