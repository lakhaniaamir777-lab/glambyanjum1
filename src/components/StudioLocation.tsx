import React from 'react';
import { Sparkles, MapPin, Home, Car, Shield, CheckCircle2, MessageCircle } from 'lucide-react';
import { STUDIO_FEATURES, BRAND } from '../data/content';

export const StudioLocation: React.FC = () => {
  return (
    <section id="studio" className="py-24 bg-[#FAF7F0] border-t border-[#E8DCCB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Studio & Venue Accessibility</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#49352F] font-bold tracking-tight">
            STUDIO & LOCATION
          </h2>
          <p className="text-base text-[#6A5048] max-w-2xl mx-auto">
            Experience uncompromised professionalism, clinical cleanliness, comfort, and luxury whether visiting our Jamnagar home studio or booking on-location venue styling.
          </p>
        </div>

        {/* Image-Free Typography-Based Studio Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          
          {/* Card 1: Home Studio */}
          <div className="rounded-2xl bg-white border border-[#C5A15B]/50 p-8 sm:p-10 flex flex-col justify-between shadow-xs relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#E8DCCB]/80 flex items-center justify-center text-[#49352F] border border-[#C5A15B]">
                  <Home className="w-6 h-6 text-[#C5A15B]" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9B6D59] font-medium">
                    Jamnagar Sanctuary
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#49352F]">
                    {STUDIO_FEATURES[0].title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#49352F]/90 leading-relaxed">
                {STUDIO_FEATURES[0].description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="text-xs uppercase tracking-wider text-[#9B6D59] font-semibold block">
                  Studio Standards:
                </span>
                <ul className="space-y-2.5">
                  {STUDIO_FEATURES[0].highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#6A5048]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8DCCB] space-y-2 text-xs text-[#9B6D59]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                <span className="font-semibold text-[#49352F]">117/A Bunglaw wadi b/h silver society khoja naka jamnagar, Gujarat</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#C5A15B] shrink-0" />
                <span>Home Studio consultations by advance appointment.</span>
              </div>
            </div>
          </div>

          {/* Card 2: On-Location Styling */}
          <div className="rounded-2xl bg-white border border-[#E8DCCB] hover:border-[#C5A15B]/50 transition-all p-8 sm:p-10 flex flex-col justify-between shadow-xs relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#49352F] flex items-center justify-center text-[#FAF7F0] border border-[#C5A15B]">
                  <Car className="w-6 h-6 text-[#DFCA98]" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9B6D59] font-medium">
                    At Your Venue
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#49352F]">
                    {STUDIO_FEATURES[1].title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#49352F]/90 leading-relaxed">
                {STUDIO_FEATURES[1].description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="text-xs uppercase tracking-wider text-[#9B6D59] font-semibold block">
                  On-Location Coverage:
                </span>
                <ul className="space-y-2.5">
                  {STUDIO_FEATURES[1].highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#6A5048]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8DCCB] flex items-center gap-2.5 text-xs text-[#6A5048]">
              <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0" />
              <span>Serving Jamnagar, Rajkot, Dwarka, and surrounding Gujarat venues.</span>
            </div>
          </div>

        </div>

        {/* Location Enquiry CTA */}
        <div className="mt-14 p-8 bg-[#E8DCCB]/40 rounded-2xl border border-[#C5A15B]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl font-bold text-[#49352F]">
              Ready to Book Your Studio Visit or Venue Styling?
            </h4>
            <p className="text-xs sm:text-sm text-[#6A5048]">
              Contact Anjum to confirm availability for your event date and location.
            </p>
          </div>

          <a
            href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
              "Hello Anjum! I would like to check availability for home studio trials or on-location makeup service in Jamnagar / Gujarat."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] rounded-md transition-colors flex items-center gap-2 whitespace-nowrap shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-[#DFCA98]" />
            <span>Enquire Venue & Dates</span>
          </a>
        </div>

      </div>
    </section>
  );
};
