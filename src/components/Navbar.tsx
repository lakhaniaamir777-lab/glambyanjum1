import React, { useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BRAND } from '../data/content';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenGuide }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Studio', href: '#studio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E8DCCB] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-serif text-2xl sm:text-3xl tracking-tight text-[#49352F] hover:text-[#C5A15B] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span className="font-semibold tracking-wider">GLAM</span>
          <span className="text-[#C5A15B] font-light text-xl">by</span>
          <span className="font-serif italic font-normal">anjum</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#49352F]/80">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#C5A15B] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C5A15B] hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={onOpenGuide}
            className="text-xs text-[#9B6D59] hover:text-[#49352F] transition-colors underline underline-offset-4 whitespace-nowrap"
            title="Website details and instructions"
          >
            Site Guide
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#49352F] hover:text-[#C5A15B] border border-[#E8DCCB] rounded-md transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Call Now</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] active:scale-[0.99] border border-[#C5A15B]/40 rounded-md transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#49352F] hover:text-[#C5A15B] focus:outline-hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E8DCCB] bg-[#FAF7F0] px-6 py-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-4 text-base font-medium text-[#49352F]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 border-b border-[#E8DCCB]/60 hover:text-[#C5A15B] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-2.5 text-sm font-medium border border-[#C5A15B] text-[#49352F] rounded-md"
              >
                <PhoneCall className="w-4 h-4 text-[#C5A15B]" />
                <span>Call +91 6351106634</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGuide();
                }}
                className="text-xs text-[#9B6D59] underline text-center"
              >
                View Website Management & Owner Guide
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
