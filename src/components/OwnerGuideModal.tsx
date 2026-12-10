import React, { useState } from 'react';
import { X, BookOpen, Image, DollarSign, Phone, Globe, ShieldAlert, Check } from 'lucide-react';
import { BRAND } from '../data/content';

interface OwnerGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OwnerGuideModal: React.FC<OwnerGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'hosting' | 'photos' | 'pricing' | 'contacts' | 'paid'>('hosting');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-[#FAF7F0] rounded-2xl overflow-hidden shadow-2xl border border-[#C5A15B] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-[#49352F] text-[#FAF7F0] flex items-center justify-between border-b border-[#C5A15B]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#C5A15B]/20 flex items-center justify-center text-[#DFCA98]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#FAF7F0]">
                Glam_by_anjum — Website Guide & Management
              </h3>
              <p className="text-xs text-[#E8DCCB]">
                Free hosting instructions, photo replacement, price updates, and contact guides
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-[#FAF7F0] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E8DCCB] bg-[#F4EFE6] px-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('hosting')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'hosting'
                ? 'border-[#C5A15B] text-[#49352F]'
                : 'border-transparent text-[#6A5048] hover:text-[#49352F]'
            }`}
          >
            1. Free Hosting & Publishing
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'photos'
                ? 'border-[#C5A15B] text-[#49352F]'
                : 'border-transparent text-[#6A5048] hover:text-[#49352F]'
            }`}
          >
            2. Updating Photos
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'pricing'
                ? 'border-[#C5A15B] text-[#49352F]'
                : 'border-transparent text-[#6A5048] hover:text-[#49352F]'
            }`}
          >
            3. Updating Prices
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'contacts'
                ? 'border-[#C5A15B] text-[#49352F]'
                : 'border-transparent text-[#6A5048] hover:text-[#49352F]'
            }`}
          >
            4. Contacts & WhatsApp
          </button>
          <button
            onClick={() => setActiveTab('paid')}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'paid'
                ? 'border-[#C5A15B] text-[#49352F]'
                : 'border-transparent text-[#6A5048] hover:text-[#49352F]'
            }`}
          >
            5. Free vs Paid Features
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-sm text-[#49352F]">
          {activeTab === 'hosting' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#49352F]">
                <Globe className="w-5 h-5 text-[#C5A15B]" />
                <span>Publishing on Free Hosting (Zero Cost)</span>
              </div>
              <p className="text-xs text-[#6A5048] leading-relaxed">
                This website is built with React, Vite, and Tailwind CSS and runs completely serverless on free hosting solutions without needing any paid subscriptions or credit cards:
              </p>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg border border-[#E8DCCB] space-y-2">
                  <span className="font-semibold text-xs text-[#49352F]">Option A: Live AI Studio Applet (Active & Free)</span>
                  <p className="text-xs text-[#6A5048]">
                    Your website is currently published and accessible on your dedicated Google Cloud Run instance:
                  </p>
                  <div className="space-y-1 pt-1">
                    <div className="text-[11px] text-[#49352F]">
                      <span className="font-semibold text-[#9B6D59]">Shared Public URL:</span>{' '}
                      <a
                        href="https://ais-pre-lowbnmnioq4j6q2gqffqu3-793575423221.asia-southeast1.run.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C5A15B] hover:underline break-all"
                      >
                        https://ais-pre-lowbnmnioq4j6q2gqffqu3-793575423221.asia-southeast1.run.app
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-[#E8DCCB] space-y-1.5">
                  <span className="font-semibold text-xs text-[#49352F]">Option B: Free Vercel / Netlify Subdomain (e.g. glambyanjum.vercel.app)</span>
                  <p className="text-xs text-[#6A5048]">
                    1. Push this code to a free GitHub repository. <br />
                    2. Connect to Vercel.com or Netlify.com (both 100% free forever for portfolios). <br />
                    3. Build command: <code className="bg-[#FAF7F0] px-1 py-0.5 rounded text-xs">npm run build</code>, Output directory: <code className="bg-[#FAF7F0] px-1 py-0.5 rounded text-xs">dist</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#49352F]">
                <Image className="w-5 h-5 text-[#C5A15B]" />
                <span>How to Add Anjum's Real Client Photos</span>
              </div>
              <p className="text-xs text-[#6A5048] leading-relaxed">
                Currently, the website displays luxury demonstration artwork so no fabricated client faces or stock models are represented as Anjum's work. To put your real photos in:
              </p>
              <ul className="space-y-2 text-xs text-[#6A5048]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                  <span><strong>Live Test in Browser:</strong> Click the "Test Photo" icon under any portfolio card to immediately preview an image from your device.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                  <span><strong>Permanent Replacement in Code:</strong> Place your JPG or PNG photos in the <code className="bg-white px-1.5 py-0.5 border border-[#E8DCCB] rounded">/public/portfolio/</code> folder, then update the image filename in <code className="bg-white px-1.5 py-0.5 border border-[#E8DCCB] rounded">src/data/content.ts</code>.</span>
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#49352F]">
                <DollarSign className="w-5 h-5 text-[#C5A15B]" />
                <span>How to Update Services & Prices</span>
              </div>
              <p className="text-xs text-[#6A5048] leading-relaxed">
                All pricing and service inclusions are centralized in one clean configuration file: <code className="bg-white px-1.5 py-0.5 border border-[#E8DCCB] rounded">src/data/content.ts</code>.
              </p>
              <div className="p-3 bg-white rounded border border-[#E8DCCB] text-xs font-mono text-[#49352F]">
                // Example in src/data/content.ts: <br />
                startingPrice: "₹10,000", <br />
                description: "A bespoke bridal look...",
              </div>
              <p className="text-xs text-[#6A5048]">
                Simply change the text in that file and the website instantly updates both the visual display cards and the WhatsApp enquiry message!
              </p>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#49352F]">
                <Phone className="w-5 h-5 text-[#C5A15B]" />
                <span>Changing Phone, WhatsApp, or Instagram</span>
              </div>
              <p className="text-xs text-[#6A5048] leading-relaxed">
                The artist's contact details are maintained in the <code className="bg-white px-1.5 py-0.5 border border-[#E8DCCB] rounded">BRAND</code> object in <code className="bg-white px-1.5 py-0.5 border border-[#E8DCCB] rounded">src/data/content.ts</code>:
              </p>
              <div className="p-3 bg-white rounded border border-[#E8DCCB] text-xs font-mono text-[#49352F]">
                phone: "+91 6351106634",<br />
                phoneRaw: "916351106634",<br />
                instagram: "glam._by._anjum",<br />
                instagramUrl: "https://www.instagram.com/glam._by._anjum/"
              </div>
              <p className="text-xs text-[#6A5048]">
                Changing this once updates all header call links, footer icons, floating buttons, and the booking form.
              </p>
            </div>
          )}

          {activeTab === 'paid' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#49352F]">
                <ShieldAlert className="w-5 h-5 text-[#C5A15B]" />
                <span>Features Requiring Paid Plans (Optional Upgrades)</span>
              </div>
              <p className="text-xs text-[#6A5048] leading-relaxed">
                The entire website is 100% free to operate. The only optional items that would involve payment in the future are:
              </p>
              <div className="space-y-2 text-xs text-[#6A5048]">
                <div className="p-3 bg-white rounded border border-[#E8DCCB]">
                  <strong>1. Custom Domain Name (e.g. www.glambyanjum.com):</strong> ~₹800/year from GoDaddy or Google Domains. You do NOT need this to get started; the free subdomain works great.
                </div>
                <div className="p-3 bg-white rounded border border-[#E8DCCB]">
                  <strong>2. Paid SMS Gateway / Email Service:</strong> Not needed because client enquiries are routed straight into your WhatsApp (+91 6351106634) completely free!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F4EFE6] border-t border-[#E8DCCB] flex items-center justify-between">
          <span className="text-xs text-[#6A5048]">
            Prepared for Glam_by_anjum · Jamnagar, Gujarat
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#49352F] text-[#FAF7F0] text-xs font-medium rounded hover:bg-[#33241F] transition-colors cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
