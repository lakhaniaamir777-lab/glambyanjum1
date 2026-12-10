import React from 'react';
import { Sparkles, MessageCircle, Check } from 'lucide-react';
import { SERVICES, BRAND } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getWhatsAppServiceLink = (service: ServiceItem) => {
    const text = `Hello Anjum! I am interested in your ${service.title} service. Could you please share availability and pricing details?`;
    return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="services" className="py-24 bg-[#FAF7F0] border-t border-[#E8DCCB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Curated Artistry</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#49352F] font-bold tracking-tight">
            MAKEUP STYLES
          </h2>
          <p className="text-base text-[#6A5048] max-w-xl mx-auto">
            Explore our four signature makeup offerings designed to highlight your natural elegance for weddings and special celebrations.
          </p>
        </div>

        {/* Exactly 4 Services Cards Grid with Consistent Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl bg-white/80 border border-[#E8DCCB] hover:border-[#C5A15B] transition-all duration-300 p-6 sm:p-7 shadow-xs hover:shadow-xl relative overflow-hidden group"
            >
              {service.tag && (
                <div className="absolute top-4 right-4 bg-[#C5A15B]/20 text-[#49352F] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded">
                  {service.tag}
                </div>
              )}

              <div className="space-y-5">
                {/* Number & Title */}
                <div className="space-y-2 border-b border-[#E8DCCB] pb-4">
                  <span className="text-xs uppercase tracking-widest text-[#C5A15B] font-bold block">
                    Style {service.title.split('.')[0]}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#49352F] leading-tight">
                    {service.title.split('. ')[1] || service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#49352F]/85 leading-relaxed">
                  {service.description}
                </p>

                {/* Inclusions */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9B6D59] block">
                    Key Highlights:
                  </span>
                  <ul className="space-y-1.5">
                    {service.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#6A5048]">
                        <Check className="w-3.5 h-3.5 text-[#C5A15B] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Exact Required Enquiry Buttons with Perfect Text-Fitting CSS */}
              <div className="pt-6 mt-6 border-t border-[#E8DCCB] space-y-2.5">
                <a
                  href={getWhatsAppServiceLink(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="enquiry-button flex items-center justify-center gap-2 w-full max-w-full min-h-[52px] py-3.5 px-4 bg-[#49352F] hover:bg-[#33241F] text-[#FAF7F0] font-semibold uppercase tracking-wider text-center text-[clamp(11px,1.1vw,13px)] rounded-lg transition-colors shadow-xs leading-snug box-border whitespace-normal overflow-wrap-break-word"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFCA98] shrink-0" />
                  <span>ENQUIRE PRICE FOR THIS SERVICE</span>
                </a>

                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full flex items-center justify-center min-h-[46px] py-2.5 px-4 text-xs font-medium text-[#49352F] hover:text-[#C5A15B] bg-[#FAF7F0] hover:bg-[#E8DCCB]/50 border border-[#E8DCCB] hover:border-[#C5A15B] rounded-lg transition-colors cursor-pointer text-center"
                >
                  Custom Enquiry Form
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Pricing Communication Note */}
        <div className="mt-14 p-6 bg-[#E8DCCB]/40 rounded-2xl border border-[#C5A15B]/30 max-w-3xl mx-auto text-center space-y-2">
          <h4 className="font-serif text-lg font-bold text-[#49352F]">Personalised Pricing Note</h4>
          <p className="text-xs sm:text-sm text-[#6A5048] leading-relaxed">
            The final price is individually communicated to each customer based on selected makeup style, customer requirements, event details, location, and specific preferences. Enquire via WhatsApp or our custom form for a tailored quotation.
          </p>
        </div>

      </div>
    </section>
  );
};
