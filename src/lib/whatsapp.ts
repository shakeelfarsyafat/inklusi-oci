/**
 * Formats a phone number to WhatsApp international format (e.g. 628123456789).
 */
export function formatWhatsAppNumber(phone: string): string {
  if (!phone) return '';
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '');

  // If starts with '0', replace with '62'
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1);
  } else if (cleaned.startsWith('8')) {
    cleaned = '62' + cleaned;
  }

  return cleaned;
}

/**
 * Generates a full WhatsApp Web / App chat URL with pre-filled message.
 */
export function createWhatsAppLink(phone: string, text?: string): string {
  const formattedNumber = formatWhatsAppNumber(phone);
  if (!formattedNumber) return '#';

  if (!text) {
    return `https://wa.me/${formattedNumber}`;
  }

  return `https://wa.me/${formattedNumber}?text=${encodeURIComponent(text)}`;
}
