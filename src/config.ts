const defaultWhatsAppUrl = 'https://wa.me/966507174948';
const message = 'مرحبًا، أرغب في معرفة المزيد عن نظام وقيت لإدارة الحجوزات والموقع الإلكتروني';

function buildWhatsAppUrl(rawUrl: string | undefined): string {
  const candidate = (rawUrl || defaultWhatsAppUrl).trim();

  try {
    const url = new URL(candidate);
    const isWhatsApp = url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(url.hostname);

    if (!isWhatsApp) return defaultWhatsAppUrl;

    url.searchParams.set('text', message);
    return url.toString();
  } catch {
    return defaultWhatsAppUrl;
  }
}

export const whatsappUrl = buildWhatsAppUrl(import.meta.env.VITE_WAQIT_WHATSAPP_URL);
