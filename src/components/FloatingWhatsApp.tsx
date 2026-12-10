import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/content';

export const FloatingWhatsApp: React.FC = () => {
  const waUrl = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(BRAND.defaultWhatsAppMessage)}`;

  return (
    <aside
      aria-label="Contact options"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#49352F] hover:bg-[#382622] text-[#FAF7F0] rounded-full shadow-xl border border-[#C5A15B] transition-all hover:scale-105 active:scale-95"
        aria-label="Chat with Anjum on WhatsApp"
      >
        <div className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-xs">
          <MessageCircle className="w-4 h-4 fill-white" />
        </div>
        <div className="flex flex-col text-left pr-1">
          <span className="text-[10px] uppercase tracking-wider text-[#DFCA98] font-semibold leading-tight">
            Book on WhatsApp
          </span>
          <span className="text-xs font-medium text-[#FAF7F0] leading-tight">
            +91 6351106634
          </span>
        </div>
      </a>
    </aside>
  );
};
