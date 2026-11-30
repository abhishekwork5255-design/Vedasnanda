/**
 * Central Brand, Contact & Location Details for Vedas Ananda
 */
export const BRAND = {
  name: 'Vedas Ananda',
  tagline: 'Pure Ayurveda, Timeless Wellness',
  sealTagline: "Nature's Wisdom & Healing",
  phoneDisplay: '+91 9540042665',
  phoneHref: 'tel:+919540042665',
  whatsappNumber: '919540042665',
  emails: ['vedasananda@gmail.com', 'vedasnanda95@gmail.com'],
  address: 'Vedas Ananda Wellness Center, Main Market, Gwalior, Madhya Pradesh, India',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM IST',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114584.7495765392!2d78.1008114!3d26.2182871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c5d1792291fb%3A0xff4fb56d65bc3adf!2sGwalior%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  logo: '/images/logo.jpg',
  heroBanner: '/images/v-detox-agni.jpg',
  heroFallback:
    'https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=1600&q=80',
};

/**
 * Helper to generate a pre-filled WhatsApp enquiry link.
 */
export function getWhatsAppUrl(customText) {
  const defaultMsg =
    'Hello Vedas Ananda, I would like to enquire about your Ayurvedic products and wellness guidance.';
  const text = encodeURIComponent(customText || defaultMsg);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}
