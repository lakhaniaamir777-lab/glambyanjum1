import React, { useState } from 'react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const PortfolioImage: React.FC<PortfolioImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover'
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full aspect-[4/5] overflow-hidden rounded-[10px] bg-[#FAF7F0] border border-[#E8DCCB] ${className}`}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={`block w-full h-full ${imgClassName} object-center`}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ) : (
        /* Neutral empty state ready for developer-managed image source */
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#FAF7F0] p-6 text-center text-[#49352F] select-none">
          <div className="w-10 h-10 rounded-full border border-[#C5A15B]/50 flex items-center justify-center mb-2 bg-[#E8DCCB]/40">
            <span className="font-serif text-sm text-[#C5A15B]">G</span>
          </div>
          <span className="text-[11px] uppercase tracking-widest text-[#9B6D59] font-medium">
            Glam_by_anjum
          </span>
          <span className="text-[10px] text-[#6A5048] mt-1">
            Portfolio Image Slot
          </span>
        </div>
      )}
    </div>
  );
};
