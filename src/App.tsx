import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { StudioLocation } from './components/StudioLocation';
import { ContactBooking } from './components/ContactBooking';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { OwnerGuideModal } from './components/OwnerGuideModal';

export default function App() {
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string>('Bridal Makeup');

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedServiceForBooking(serviceTitle);
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#49352F] flex flex-col font-sans selection:bg-[#C5A15B]/30 selection:text-[#49352F]">
      {/* Top Bar with One-Row 3-Zone Contract */}
      <Navbar
        onOpenBooking={() => scrollToContact()}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Page 1: Hero & Highlights */}
        <Hero onBookClick={() => scrollToContact()} />

        {/* Page 2: About Anjum & Philosophy */}
        <About />

        {/* Page 3: Services & Pricing */}
        <Services onSelectService={(service) => scrollToContact(service)} />

        {/* Page 4: Portfolio & Transformations */}
        <Portfolio />

        {/* Page 5: Studio & Location */}
        <StudioLocation />

        {/* Page 6: Contact & Booking */}
        <ContactBooking preselectedService={selectedServiceForBooking} />
      </main>

      {/* Footer */}
      <Footer onOpenGuide={() => setIsGuideOpen(true)} />

      {/* Persistent Floating WhatsApp Shortcut */}
      <FloatingWhatsApp />

      {/* Owner & Website Management Guide Modal */}
      <OwnerGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}
