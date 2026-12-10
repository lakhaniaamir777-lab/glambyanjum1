import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, MapPin, CalendarCheck } from 'lucide-react';
import { BRAND } from '../data/content';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section id="home" className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden bg-[#FAF7F0]">
      {/* Editorial ambient radial glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[#C5A15B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-5 left-1/4 w-96 h-96 bg-[#E8DCCB]/50 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Small Introductory Label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8DCCB]/60 border border-[#C5A15B]/30 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Professional Makeup Artistry · Jamnagar</span>
          </div>

          {/* Main Heading with Editorial Typography */}
          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#49352F] font-bold tracking-tight leading-[1.08] text-balance">
              {BRAND.heroHeadline}
            </h1>
            <p className="font-serif text-lg sm:text-xl text-[#9B6D59] italic font-normal tracking-wide max-w-2xl mx-auto">
              “{BRAND.tagline}”
            </p>
          </div>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#49352F]/85 leading-relaxed max-w-2xl mx-auto">
            {BRAND.heroSupporting}
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="#portfolio"
              className="px-7 py-4 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] active:scale-[0.99] rounded-md transition-all shadow-md flex items-center gap-2 border border-[#C5A15B]/30"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#DFCA98]" />
            </a>

            <button
              onClick={onBookClick}
              className="px-7 py-4 text-xs sm:text-sm font-medium tracking-widest uppercase text-[#49352F] hover:text-[#C5A15B] bg-[#FAF7F0] hover:bg-[#E8DCCB]/40 border border-[#C5A15B]/60 rounded-md transition-all shadow-2xs cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-12 border-t border-[#E8DCCB] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-3xl mx-auto text-xs text-[#6A5048]">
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
