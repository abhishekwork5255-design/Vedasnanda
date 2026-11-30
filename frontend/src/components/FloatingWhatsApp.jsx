import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/brand';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(
        'Hello Vedas Ananda, I would like to enquire about your Ayurvedic products.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vedas Ananda on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white pl-4 pr-5 py-3 shadow-xl transition-all hover:scale-105"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-semibold hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
