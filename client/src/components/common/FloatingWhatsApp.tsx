import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { AppLanguage } from '../../types';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
}

export function FloatingWhatsApp({ whatsappNumber }: FloatingWhatsAppProps) {
  const { i18n, t } = useTranslation();
  const url = buildGeneralWhatsAppUrl({
    language: (i18n.language || 'en') as AppLanguage,
    whatsappNumber,
  });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dada Perfume on WhatsApp"
      className="fixed bottom-5 right-5 z-30 hidden lg:inline-flex items-center gap-2.5 px-4 py-3 bg-panel/95 hover:bg-accent text-ink hover:text-on-accent border border-accent/45 shadow-lg transition-colors duration-200"
    >
      <MessageCircle className="w-4 h-4 text-accent group-hover:text-current" />
      <span className="text-xs uppercase tracking-[0.16em] font-medium">{t('nav.whatsapp')}</span>
    </a>
  );
}
