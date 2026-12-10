import React from 'react';
import { Phone, MessageCircle, Instagram, MapPin, Sparkles } from 'lucide-react';
import { BRAND } from '../data/content';

interface FooterProps {
  onOpenGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenGuide }) => {
  return (
    <footer className="bg-[#49352F] text-[#FAF7F0] border-t border-[#C5A15B]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-block font-serif text-2xl tracking-wider text-[#FAF7F0]">
              GLAM <span className="text-[#C5A15B] italic">by</span> anjum
            </a>
            <p className="font-serif italic text-base text-[#DFCA98]">
              “{BRAND.tagline}”
            </p>
            <p className="text-xs text-[#E8DCCB]/80 max-w-sm leading-relaxed">
              {BRAND.subtitle}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="w-9 h-9 rounded-full bg-[#FAF7F0]/10 hover:bg-[#C5A15B] flex items-center justify-center text-[#FAF7F0] transition-colors"
                aria-label="Call Anjum"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(BRAND.defaultWhatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF7F0]/10 hover:bg-[#25D366] flex items-center justify-center text-[#FAF7F0] transition-colors"
                aria-label="WhatsApp Anjum"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF7F0]/10 hover:bg-[#E1306C] flex items-center justify-center text-[#FAF7F0] transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#DFCA98] block">
              Quick Navigation
            </span>
            <ul className="space-y-2 text-xs text-[#E8DCCB]">
              <li><a href="#home" className="hover:text-[#C5A15B] transition-colors">Home & Highlights</a></li>
              <li><a href="#about" className="hover:text-[#C5A15B] transition-colors">About Anjum's Philosophy</a></li>
              <li><a href="#services" className="hover:text-[#C5A15B] transition-colors">Services & Pricing (Bridal)</a></li>
              <li><a href="#portfolio" className="hover:text-[#C5A15B] transition-colors">Portfolio & Before/After</a></li>
              <li><a href="#studio" className="hover:text-[#C5A15B] transition-colors">Jamnagar Studio & Travel</a></li>
              <li><a href="#contact" className="hover:text-[#C5A15B] transition-colors">Contact & Booking Enquiry</a></li>
            </ul>
          </div>

          {/* Service Areas & Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#DFCA98] block">
              Location & Hours
            </span>
            <div className="space-y-2 text-xs text-[#E8DCCB]/90">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                <span>Jamnagar, Gujarat, India (Home Studio & On-Location Styling)</span>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                <span>Consultations & Sessions by Advance Appointment</span>
              </div>
              <p className="pt-2 text-[11px] text-[#DFCA98]/80 leading-relaxed">
                Bridal makeup packages, party glam, and side makeup across Jamnagar, Rajkot, Dwarka, and Saurashtra.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Management Guide Link */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#E8DCCB]/60">
          <p>© {new Date().getFullYear()} Glam_by_anjum. All rights reserved.</p>
          
          <div className="text-center py-2 px-4 rounded-xl bg-[#FAF7F0]/5 border border-[#C5A15B]/30 text-[#DFCA98] shadow-xs">
            <span className="font-medium tracking-wide">Made by Horizon and Aamir lakhani</span>
            <span className="block text-[11px] text-[#E8DCCB]/80 mt-0.5">
              Contact: <a href="https://aamirlakhaniportfolio.ai.studio" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#C5A15B]">aamirlakhaniportfolio.ai.studio</a>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenGuide}
              className="text-[#DFCA98] hover:underline cursor-pointer"
            >
              Website Management & Publishing Instructions
            </button>
            <span>Jamnagar, Gujarat</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
