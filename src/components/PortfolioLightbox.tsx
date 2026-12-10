import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { GalleryImage } from '../data/galleryData';
import { PortfolioImage } from './PortfolioImage';
import { BRAND } from '../data/content';

interface LightboxProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const PortfolioLightbox: React.FC<LightboxProps> = ({ image, onClose, onPrev, onNext }) => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    if (!image) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, handleKeyDown]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#FAF7F0] rounded-2xl overflow-hidden shadow-2xl border border-[#C5A15B]/40 flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#49352F]/80 text-[#FAF7F0] hover:bg-[#49352F] transition-colors cursor-pointer"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Previous & Next Navigation Buttons */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#49352F]/80 text-[#FAF7F0] hover:bg-[#49352F] transition-colors cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 md:right-[52%] top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#49352F]/80 text-[#FAF7F0] hover:bg-[#49352F] transition-colors cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Left Side: Image Display with object-fit: contain */}
        <div className="md:w-1/2 bg-[#1A110E] min-h-[320px] flex items-center justify-center p-6 relative">
          <PortfolioImage
            src={image.src}
            alt={image.alt}
            className="h-full border-0 bg-transparent"
            imgClassName="object-contain"
          />
        </div>

        {/* Right Side: Metadata & Enquiry */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#9B6D59] font-medium block">
              {image.category}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#49352F]">
              {image.title}
            </h3>
            <p className="font-serif italic text-base text-[#6A5048]">
              {image.subtitle}
            </p>
            <p className="text-sm text-[#49352F]/90 leading-relaxed">
              {image.description}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E8DCCB]">
            <a
              href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                `Hello Anjum! I am interested in booking a look similar to "${image.title}" from your ${image.category} gallery. Please share availability details.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F0] bg-[#49352F] hover:bg-[#33241F] rounded-md transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#DFCA98]" />
              <span>Enquire Price for This Look</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
