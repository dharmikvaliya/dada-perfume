import type { AppLanguage } from '../types';

export const DEFAULT_WHATSAPP_NUMBER = '919737913964';

export interface WhatsAppBagItem {
  name: string;
  variantLabel?: string;
  quantity: number;
  pricePaise?: number | null;
}

export function formatPaiseToINR(pricePaise: number | null | undefined): string | null {
  if (typeof pricePaise !== 'number' || pricePaise <= 0) return null;
  const rupees = pricePaise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees);
}

export function buildBagWhatsAppUrl(params: {
  items: WhatsAppBagItem[];
  language: AppLanguage;
  pinCode?: string;
  whatsappNumber?: string;
}): string {
  const phone = params.whatsappNumber || DEFAULT_WHATSAPP_NUMBER;
  const { items, language, pinCode } = params;

  const lines: string[] = [];

  if (language === 'gu') {
    lines.push('જય કષ્ટભંજન દેવ 🙏');
    lines.push('');
    lines.push('દાદા પરફ્યુમની વેબસાઇટ પરથી મને નીચેના પરફ્યુમ વિશે માહિતી જોઈએ છે.');
    lines.push('');
    items.forEach((item) => {
      lines.push(`પરફ્યુમ: ${item.name}`);
      if (item.variantLabel) lines.push(`સાઇઝ: ${item.variantLabel}`);
      lines.push(`જથ્થો: ${item.quantity}`);
      const price = formatPaiseToINR((item.pricePaise || 0) * item.quantity);
      if (price) lines.push(`અંદાજિત ભાવ: ${price}`);
      lines.push('');
    });
    if (pinCode?.trim()) lines.push(`ડિલિવરી પિનકોડ: ${pinCode.trim()}`);
    lines.push('કૃપા કરીને ઉપલબ્ધ સાઇઝ, ભાવ અને કુરિયર ચાર્જની માહિતી આપશો.');
    lines.push('');
    lines.push('આભાર.');
  } else if (language === 'hi') {
    lines.push('जय कष्टभंजन देव 🙏');
    lines.push('');
    lines.push('दादा परफ्यूम की वेबसाइट से मुझे निम्नलिखित परफ्यूम की जानकारी चाहिए:');
    lines.push('');
    items.forEach((item) => {
      lines.push(`परफ्यूम: ${item.name}`);
      if (item.variantLabel) lines.push(`साइज: ${item.variantLabel}`);
      lines.push(`मात्रा: ${item.quantity}`);
      const price = formatPaiseToINR((item.pricePaise || 0) * item.quantity);
      if (price) lines.push(`कीमत: ${price}`);
      lines.push('');
    });
    if (pinCode?.trim()) lines.push(`डिलीवरी पिन कोड: ${pinCode.trim()}`);
    lines.push('कृपया उपलब्ध साइज, कीमत और कूरियर चार्ज की जानकारी दें।');
    lines.push('');
    lines.push('धन्यवाद।');
  } else {
    lines.push('Hello Dada Perfume,');
    lines.push('');
    lines.push('I would like to enquire about the following fragrance(s) from your website:');
    lines.push('');
    items.forEach((item) => {
      lines.push(`• ${item.name}${item.variantLabel ? ` (${item.variantLabel})` : ''} × ${item.quantity}`);
      const price = formatPaiseToINR((item.pricePaise || 0) * item.quantity);
      if (price) lines.push(`  Line total: ${price}`);
    });
    lines.push('');
    if (pinCode?.trim()) lines.push(`Delivery PIN Code: ${pinCode.trim()}`);
    lines.push('Please confirm available bottle sizes, INR prices, and courier charges.');
    lines.push('Thank you.');
  }

  if (items.length && items.every(i => (i.pricePaise || 0) > 0)) {
    const total = formatPaiseToINR(items.reduce((sum,i)=>sum+(i.pricePaise || 0)*i.quantity,0));
    const label = {en:'Subtotal before delivery',gu:'કુરિયર ચાર્જ સિવાય કુલ',hi:'डिलीवरी से पहले कुल'}[language];
    lines.splice(language === "en" ? lines.length-2 : lines.length-3,0,`${label}: ${total}`,'');
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildGeneralWhatsAppUrl(params: {
  language: AppLanguage;
  contextMessage?: string;
  whatsappNumber?: string;
}): string {
  const phone = params.whatsappNumber || DEFAULT_WHATSAPP_NUMBER;
  const greeting =
    params.language === 'gu'
      ? 'જય કષ્ટભંજન દેવ 🙏\n\nદાદા પરફ્યુમ, સુરત — મને પરફ્યુમ વિશે માહિતી જોઈએ છે.'
      : params.language === 'hi'
        ? 'जय कष्टभंजन देव 🙏\n\nदादा परफ्यूम, सूरत — मुझे परफ्यूम के बारे में जानकारी चाहिए।'
        : 'Hello Dada Perfume Surat, I would like assistance choosing a fragrance and checking prices.';

  const text = params.contextMessage ? `${greeting}\n\n${params.contextMessage}` : greeting;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
