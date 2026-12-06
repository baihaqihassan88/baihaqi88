import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Dr. Baihaqi melalui WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-semibold text-[#111111] bg-[#C69B46] rounded-lg shadow-lg border border-[#111111]/15 hover:bg-[#d5aa54] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp Dr. Baihaqi</span>
    </a>
  );
}
