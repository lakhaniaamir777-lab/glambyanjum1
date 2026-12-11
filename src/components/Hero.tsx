import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, MapPin, CalendarCheck, Star } from 'lucide-react';
import { BRAND } from '../data/content';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section id="home" className="relative pt-20 pb-28 lg:pt-32 lg:pb-36 overflow-hidden bg-[#FAF7F0]">
      {/* Editorial ambient radial glow & luxury architectural rings */}
      <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-[#C5A15B]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#E8DCCB]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Small Introductory Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#FAF7F0] border border-[#C5A15B]/40 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-[#C5A15B]" />
            <span>Signature Bridal & HD Artistry · Jamnagar</span>
          </div>

          {/* Main Heading with Editorial Typography */}
          <div className="space-y-5">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#49352F] font-bold tracking-tight leading-[1.08] text-balance">
              {BRAND.heroHeadline}
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#9B6D59] italic font-normal tracking-wide max-w-2xl mx-auto">
              “{BRAND.tagline}”
            </p>
          </div>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#49352F]/85 leading-relaxed max-w-2xl mx-auto font-light">
            {BRAND.heroSupporting}
          </p>

          {/* CTAs */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="#portfolio"
              className="px-8 py-4 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] active:scale-[0.99] rounded-md transition-all shadow-lg flex items-center gap-2.5 border border-[#C5A15B]/40"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#DFCA98]" />
            </a>

            <button
              onClick={onBookClick}
              className="px-8 py-4 text-xs sm:text-sm font-medium tracking-widest uppercase text-[#49352F] hover:text-[#C5A15B] bg-[#FAF7F0] hover:bg-[#E8DCCB]/40 border border-[#C5A15B]/70 rounded-md transition-all shadow-xs cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Eye-Catching Highlight Strip */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-xl bg-white/80 border border-[#E8DCCB] shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[#C5A15B]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-serif font-bold text-sm text-[#49352F]">Bespoke Bridal</span>
              </div>
              <p className="text-[11px] text-[#6A5048]">Tailored around your lehenga & jewelry</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#E8DCCB] shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[#C5A15B]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-serif font-bold text-sm text-[#49352F]">HD 4K Finish</span>
              </div>
              <p className="text-[11px] text-[#6A5048]">Flawless camera-ready skin glow</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#E8DCCB] shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[#C5A15B]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-serif font-bold text-sm text-[#49352F]">On-Location</span>
              </div>
              <p className="text-[11px] text-[#6A5048]">Jamnagar & Gujarat venue styling</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 border border-[#E8DCCB] shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[#C5A15B]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-serif font-bold text-sm text-[#49352F]">Sanitized Kit</span>
              </div>
              <p className="text-[11px] text-[#6A5048]">Strict medical hygiene standards</p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-[#E8DCCB] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-3xl mx-auto text-xs text-[#6A5048]">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Jamnagar Home Studio & Gujarat Travel</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Medical-Grade Hygiene Protocol</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CalendarCheck className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Advance Bookings Open</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
