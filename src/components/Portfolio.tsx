import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { bridalImages, sideImages, GalleryImage } from '../data/galleryData';
import { BridalGallery } from './BridalGallery';
import { SideMakeupGallery } from './SideMakeupGallery';
import { PortfolioLightbox } from './PortfolioLightbox';

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bridal' | 'side'>('bridal');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const currentImages = activeTab === 'bridal' ? bridalImages : sideImages;

  const handleSelect = (img: GalleryImage) => {
    setSelectedImage(img);
  };

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = currentImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    setSelectedImage(currentImages[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = currentImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % currentImages.length;
    setSelectedImage(currentImages[nextIndex]);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#FAF7F0] border-t border-[#E8DCCB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9B6D59] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Dedicated Visual Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#49352F] font-bold tracking-tight">
            PORTFOLIO GALLERIES
          </h2>
          <p className="text-base text-[#6A5048] max-w-xl mx-auto">
            Explore our professional galleries featuring exactly 18 image panels (9 bridal and 9 side makeup looks).
          </p>

          {/* Gallery Tabs */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setActiveTab('bridal')}
              className={`px-6 py-3 text-xs font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer ${
                activeTab === 'bridal'
                  ? 'bg-[#49352F] text-[#FAF7F0] shadow-sm'
                  : 'bg-white text-[#49352F] hover:bg-[#E8DCCB]'
              }`}
            >
              Gallery 01 — Bridal Makeup (9 Panels)
            </button>
            <button
              onClick={() => setActiveTab('side')}
              className={`px-6 py-3 text-xs font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer ${
                activeTab === 'side'
                  ? 'bg-[#49352F] text-[#FAF7F0] shadow-sm'
                  : 'bg-white text-[#49352F] hover:bg-[#E8DCCB]'
              }`}
            >
              Gallery 02 — Side Makeup (9 Panels)
            </button>
          </div>
        </div>

        {/* Active Gallery Rendering */}
        {activeTab === 'bridal' ? (
          <BridalGallery images={bridalImages} onSelect={handleSelect} />
        ) : (
          <SideMakeupGallery images={sideImages} onSelect={handleSelect} />
        )}

        {/* Lightbox Modal */}
        <PortfolioLightbox
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />

      </div>
    </section>
  );
};
