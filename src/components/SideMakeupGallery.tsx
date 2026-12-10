import React from 'react';
import { PortfolioImage } from './PortfolioImage';
import { GalleryImage } from '../data/galleryData';
import { Maximize2 } from 'lucide-react';

interface GalleryProps {
  images: GalleryImage[];
  onSelect: (image: GalleryImage) => void;
}

export const SideMakeupGallery: React.FC<GalleryProps> = ({ images, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {images.map((item) => (
        <div
          key={item.id}
          className="group relative rounded-2xl overflow-hidden bg-white border border-[#E8DCCB] hover:border-[#C5A15B] transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer"
          onClick={() => onSelect(item)}
        >
          <PortfolioImage src={item.src} alt={item.alt} imgClassName="object-cover" />
          <div className="absolute inset-0 bg-[#33241F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="p-3 bg-[#FAF7F0] text-[#49352F] rounded-full shadow-md hover:bg-[#C5A15B] hover:text-white transition-colors">
              <Maximize2 className="w-5 h-5" />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
