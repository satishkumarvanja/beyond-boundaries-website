import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '+44 7352676681';
  const prefilledMessage = encodeURIComponent(
    'Hello Beyond Boundaries, I would like to speak with an advisor regarding higher education abroad.'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${prefilledMessage}`;

  return (
    <aside aria-label="WhatsApp Support" className="fixed bottom-6 right-6 z-40 group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-[#25D366] text-white px-4 py-3 shadow-editorial-elevated hover:bg-[#20ba59] transition-all duration-300 group-hover:scale-105 border border-white/20"
        aria-label="Chat with an Academic Advisor on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="text-xs font-semibold tracking-wide hidden sm:inline-block">
          Advisory WhatsApp
        </span>
      </a>
    </aside>
  );
}
