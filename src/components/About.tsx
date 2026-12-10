import React from 'react';
import { Sparkles, HeartHandshake } from 'lucide-react';
import { BRAND, PHILOSOPHY_PILLARS } from '../data/content';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#FAF7F0] border-t border-[#E8DCCB] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>The Artist & Philosophy</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#49352F] font-bold tracking-tight">
            MEET THE ARTIST
          </h2>
          <p className="font-serif italic text-lg text-[#9B6D59]">
            “Beauty is not about changing who you are. It's about bringing out the features that make you unique.”
          </p>
        </div>

        {/* Editorial Typography-Focused Layout */}
        <div className="space-y-12">
          
          {/* Main Statement Quote Box */}
          <div className="relative p-8 sm:p-12 bg-[#E8DCCB]/40 rounded-2xl border-l-2 border-[#C5A15B] space-y-6 shadow-xs">
            <span className="font-serif text-4xl text-[#C5A15B] select-none block leading-none">“</span>
            <blockquote className="font-serif text-xl sm:text-2xl text-[#49352F] italic leading-relaxed">
              {BRAND.philosophy}
            </blockquote>
            <div className="pt-4 border-t border-[#C5A15B]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9B6D59]">
              <span className="font-semibold tracking-wider uppercase">— Anjum, Professional Makeup Artist</span>
              <span>Jamnagar, Gujarat, India</span>
            </div>
          </div>

          {/* Detailed Editorial Paragraphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base text-[#49352F]/90 leading-relaxed">
            <div className="space-y-4">
              <p>
                At <span className="font-semibold text-[#49352F]">Glam_by_anjum</span>, every makeup look is approached with meticulous attention to detail, precision, and an unyielding commitment to individual beauty.
              </p>
              <p>
                Rather than relying on heavy masking layers, Anjum focuses on glowing skin, softly defined eyes, and beautifully balanced finishes that feel lightweight and natural in person as well as under camera flashes.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Whether you are preparing for a grand wedding ceremony, an intimate family celebration, or an evening gala, your session is tailored specifically around your facial structure, skin undertones, and attire.
              </p>
              <p>
                With strict hygiene protocols, premium professional products, and a calm home studio sanctuary in Jamnagar, every client is ensured an unhurried, luxurious, and confidence-inspiring experience.
              </p>
            </div>
          </div>

          {/* Core Philosophy Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 bg-white/60 border border-[#E8DCCB] rounded-xl hover:border-[#C5A15B] transition-all space-y-2 shadow-2xs"
              >
                <h4 className="font-serif text-lg font-bold text-[#49352F]">
                  {pillar.title}
                </h4>
                <span className="text-[10px] uppercase tracking-wider text-[#9B6D59] font-semibold block">
                  {pillar.subtitle}
                </span>
                <p className="text-xs text-[#6A5048] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Call to Actions */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-6 py-3.5 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] rounded-md transition-colors flex items-center gap-2 shadow-sm"
            >
              <HeartHandshake className="w-4 h-4 text-[#DFCA98]" />
              <span>Enquire With Anjum</span>
            </a>

            <a
              href="#portfolio"
              className="px-6 py-3.5 text-xs font-medium tracking-wide text-[#49352F] hover:text-[#C5A15B] border border-[#E8DCCB] hover:border-[#C5A15B] rounded-md transition-colors"
            >
              <span>View Portfolio Galleries</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
