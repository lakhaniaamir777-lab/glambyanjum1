import React, { useState } from 'react';
import { Phone, MessageCircle, Instagram, Send, CheckCircle2, Copy, Sparkles, AlertCircle } from 'lucide-react';
import { BRAND, SERVICES, FAQS } from '../data/content';
import { BookingFormData } from '../types';

interface ContactBookingProps {
  preselectedService?: string;
}

export const ContactBooking: React.FC<ContactBookingProps> = ({ preselectedService = 'Bridal Makeup HD' }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    eventDate: '',
    eventType: 'Bridal Ceremony',
    requiredService: preselectedService,
    locationType: 'on_location',
    eventVenue: '',
    guestCount: '1',
    additionalNotes: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const eventTypes = [
    'Bridal Ceremony / Wedding',
    'Reception',
    'Sangeet / Mehendi',
    'Engagement / Ring Ceremony',
    'Party / Cocktail / Gala',
    'Bridesmaid / Family Gathering',
    'Pre-Bridal Skincare / Consultation',
  ];

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your full name';
    if (!formData.phone.trim()) {
      errors.phone = 'Please provide your WhatsApp / Phone number';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Please provide a valid 10-digit phone number';
    }
    if (!formData.eventDate) errors.eventDate = 'Please select your planned event date';
    if (!formData.requiredService) errors.requiredService = 'Please select a required service';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const constructFormattedMessage = () => {
    return `*Appointment Enquiry - Glam_by_anjum*
• *Client Name:* ${formData.fullName}
• *Phone:* ${formData.phone}
• *Event Date:* ${formData.eventDate}
• *Event Type:* ${formData.eventType}
• *Requested Service:* ${formData.requiredService}
• *Location Choice:* ${formData.locationType === 'home_studio' ? 'Jamnagar Home Studio' : `On-Location (${formData.eventVenue || 'Venue in Jamnagar/Gujarat'})`}
• *Number of Persons:* ${formData.guestCount}
${formData.additionalNotes ? `• *Special Notes:* ${formData.additionalNotes}` : ''}

_Sent via Glam_by_anjum Official Website_`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedMessage = constructFormattedMessage();
    const waUrl = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(formattedMessage)}`;

    setSubmittedMessage(formattedMessage);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    if (!submittedMessage) return;
    navigator.clipboard.writeText(submittedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF7F0] border-t border-[#E8DCCB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Connect & Enquire</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#49352F] font-bold tracking-tight">
            CONTACT & BOOKING ENQUIRY
          </h2>
          <p className="text-base text-[#6A5048] max-w-xl mx-auto">
            Bookings are confirmed directly with Anjum. Submit your custom enquiry below or connect instantly via WhatsApp or phone.
          </p>
        </div>

        {/* 3 Prominent Contact Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="p-6 rounded-xl bg-white/70 border border-[#E8DCCB] hover:border-[#C5A15B] hover:shadow-md transition-all group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-[#E8DCCB]/60 group-hover:bg-[#C5A15B] transition-colors flex items-center justify-center text-[#49352F] group-hover:text-white shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#9B6D59] font-semibold block">
                Call Direct
              </span>
              <span className="font-serif text-lg font-bold text-[#49352F] group-hover:text-[#C5A15B] transition-colors block">
                {BRAND.phoneFormatted}
              </span>
              <span className="text-xs text-[#6A5048]">Instant voice conversation</span>
            </div>
          </a>

          <a
            href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(BRAND.defaultWhatsAppMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-[#49352F] text-[#FAF7F0] border border-[#C5A15B] hover:bg-[#33241F] hover:shadow-lg transition-all group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-xs">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#DFCA98] font-semibold block">
                WhatsApp Enquiry
              </span>
              <span className="font-serif text-lg font-bold text-[#FAF7F0] block">
                Chat with Anjum
              </span>
              <span className="text-xs text-[#E8DCCB]">Direct custom quotation</span>
            </div>
          </a>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-white/70 border border-[#E8DCCB] hover:border-[#C5A15B] hover:shadow-md transition-all group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-[#E8DCCB]/60 group-hover:bg-[#E1306C] transition-colors flex items-center justify-center text-[#49352F] group-hover:text-white shrink-0">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#9B6D59] font-semibold block">
                Instagram Portfolio
              </span>
              <span className="font-serif text-lg font-bold text-[#49352F] group-hover:text-[#C5A15B] transition-colors block">
                @{BRAND.instagram}
              </span>
              <span className="text-xs text-[#6A5048]">Latest reels & bride photos</span>
            </div>
          </a>
        </div>

        {/* 2-Column: Custom Enquiry Form & FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Custom Enquiry Form */}
          <div className="lg:col-span-7 bg-white/80 rounded-2xl border border-[#C5A15B]/40 p-6 sm:p-10 shadow-xs">
            <div className="mb-6 space-y-1">
              <h3 className="font-serif text-2xl font-bold text-[#49352F]">
                Custom Enquiry Form
              </h3>
              <p className="text-xs text-[#6A5048]">
                Fill out your event and service details below. Submission securely packages your enquiry into WhatsApp for Anjum to provide a custom quotation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Priyal Patel"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  />
                  {formErrors.fullName && (
                    <span className="text-[11px] text-red-700 mt-1 block">{formErrors.fullName}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  />
                  {formErrors.phone && (
                    <span className="text-[11px] text-red-700 mt-1 block">{formErrors.phone}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  />
                  {formErrors.eventDate && (
                    <span className="text-[11px] text-red-700 mt-1 block">{formErrors.eventDate}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    Event Type
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  >
                    {eventTypes.map((et) => (
                      <option key={et} value={et}>{et}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    Required Makeup Style *
                  </label>
                  <select
                    value={formData.requiredService}
                    onChange={(e) => setFormData({ ...formData, requiredService: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                    Number of Persons
                  </label>
                  <select
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  >
                    <option value="1 (Bride/Client only)">1 (Bride/Client only)</option>
                    <option value="2 (Bride + 1 Guest)">2 (Bride + 1 Guest)</option>
                    <option value="3-5 (Bride + Bridesmaids/Family)">3-5 (Bride + Bridesmaids/Family)</option>
                    <option value="6+ (Large Bridal Party)">6+ (Large Bridal Party)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                  Location Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
                  <label className={`flex items-center gap-2 p-3 rounded-md border text-xs cursor-pointer ${formData.locationType === 'home_studio' ? 'border-[#C5A15B] bg-[#E8DCCB]/40 text-[#49352F] font-semibold' : 'border-[#E8DCCB] bg-white text-[#6A5048]'}`}>
                    <input
                      type="radio"
                      name="locationType"
                      checked={formData.locationType === 'home_studio'}
                      onChange={() => setFormData({ ...formData, locationType: 'home_studio' })}
                    />
                    <span>Jamnagar Home Studio</span>
                  </label>

                  <label className={`flex items-center gap-2 p-3 rounded-md border text-xs cursor-pointer ${formData.locationType === 'on_location' ? 'border-[#C5A15B] bg-[#E8DCCB]/40 text-[#49352F] font-semibold' : 'border-[#E8DCCB] bg-white text-[#6A5048]'}`}>
                    <input
                      type="radio"
                      name="locationType"
                      checked={formData.locationType === 'on_location'}
                      onChange={() => setFormData({ ...formData, locationType: 'on_location' })}
                    />
                    <span>On-Location (Venue / Residence)</span>
                  </label>
                </div>

                {formData.locationType === 'on_location' && (
                  <input
                    type="text"
                    value={formData.eventVenue}
                    onChange={(e) => setFormData({ ...formData, eventVenue: e.target.value })}
                    placeholder="Event venue name or area in Jamnagar / Gujarat"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#49352F] uppercase tracking-wider mb-1">
                  Additional Requirements or Preferences
                </label>
                <textarea
                  rows={3}
                  value={formData.additionalNotes}
                  onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                  placeholder="Mention ready time, attire colors, skin sensitivity, or specific styling preferences..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8DCCB] rounded-md focus:outline-hidden focus:border-[#C5A15B] text-[#49352F]"
                />
              </div>

              <div className="p-3 bg-[#E8DCCB]/30 rounded text-xs text-[#6A5048] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                <span>
                  Submitting this form opens WhatsApp directly with your structured enquiry for Anjum (+91 6351106634).
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-md bg-[#49352F] hover:bg-[#33241F] text-[#FAF7F0] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#C5A15B]/40 transition-colors shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#DFCA98]" />
                <span>Send Custom Enquiry via WhatsApp</span>
              </button>
            </form>

            {submittedMessage && (
              <div className="mt-6 p-4 rounded-lg bg-[#E8DCCB]/60 border border-[#C5A15B] space-y-3 animate-in fade-in">
                <div className="flex items-center gap-2 text-xs font-bold text-[#49352F]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A15B]" />
                  <span>Enquiry formatted! WhatsApp chat window opened.</span>
                </div>
                <pre className="p-3 bg-white rounded text-[11px] text-[#49352F] whitespace-pre-wrap font-sans border border-[#E8DCCB]">
                  {submittedMessage}
                </pre>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#49352F] text-[#FAF7F0] rounded text-xs hover:bg-[#33241F] transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
                </button>
              </div>
            )}
          </div>

          {/* FAQs & Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/70 p-6 sm:p-8 rounded-2xl border border-[#E8DCCB] space-y-4 shadow-2xs">
              <h4 className="font-serif text-xl font-bold text-[#49352F]">
                Frequently Asked Questions
              </h4>
              <div className="space-y-4">
                {FAQS.map((faq, index) => (
                  <div key={index} className="border-b border-[#E8DCCB]/80 pb-4 last:border-b-0">
                    <p className="text-xs font-semibold text-[#49352F]">
                      {faq.q}
                    </p>
                    <p className="text-xs text-[#6A5048] mt-1 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
