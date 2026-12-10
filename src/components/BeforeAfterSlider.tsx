import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#9B6D59] font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
          <span>Interactive Artistry Reveal</span>
        </div>
        <h4 className="font-serif text-2xl text-[#49352F] mt-1">Luminous Transformation</h4>
        <p className="text-xs text-[#6A5048] max-w-md mx-auto mt-1">
          Drag the slider left and right to observe skin-prep, seamless color correction, and luminous HD glow.
        </p>
      </div>

      <div
        className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden select-none cursor-ew-resize border border-[#C5A15B]/30 shadow-md bg-[#FAF7F0]"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER Layer (Right side - Full Canvas) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#49352F] via-[#33241F] to-[#251A17] flex items-center justify-center p-6 text-center text-[#FAF7F0]">
          <div className="max-w-xs space-y-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#DFCA98] bg-[#C5A15B]/20 px-2.5 py-1 rounded">
              After: Flawless HD Glow
            </span>
            <div className="w-24 h-24 mx-auto rounded-full border-2 border-[#C5A15B] p-1 flex items-center justify-center bg-gradient-to-tr from-[#C5A15B]/20 to-[#FAF7F0]/10">
              <div className="w-full h-full rounded-full bg-[#E5CBB9] relative overflow-hidden flex items-center justify-center">
                {/* Soft sculpted features */}
                <div className="absolute inset-x-2 top-8 h-2 bg-[#FAF7F0]/40 rounded-full blur-[1px]" />
                <div className="w-8 h-3 bg-[#9B564E] rounded-full mt-7" />
                <div className="absolute top-6 left-3 w-4 h-1.5 bg-[#2B1B17] rounded-full" />
                <div className="absolute top-6 right-3 w-4 h-1.5 bg-[#2B1B17] rounded-full" />
              </div>
            </div>
            <h5 className="font-serif text-lg text-[#FAF7F0]">Glass Skin Radiance</h5>
            <p className="text-xs text-[#E8DCCB] leading-relaxed">
              Dewy base, illuminated high points, softly defined eyes, and velvety neutral lips designed to stay fresh all night.
            </p>
          </div>
        </div>

        {/* BEFORE Layer (Left side - Clipped by Slider) */}
        <div
          className="absolute inset-0 bg-[#E8DCCB] border-r border-[#C5A15B] flex items-center justify-center p-6 text-center text-[#49352F] overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <div className="min-w-[280px] max-w-xs space-y-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#9B6D59] bg-[#49352F]/10 px-2.5 py-1 rounded">
              Before: Natural Canvas
            </span>
            <div className="w-24 h-24 mx-auto rounded-full border border-[#9B6D59]/40 p-1 flex items-center justify-center bg-white/40">
              <div className="w-full h-full rounded-full bg-[#D8BEA8] relative overflow-hidden flex items-center justify-center">
                <div className="w-7 h-2 bg-[#9B6D59]/60 rounded-full mt-7" />
                <div className="absolute top-7 left-3 w-3 h-1 bg-[#49352F]/50 rounded-full" />
                <div className="absolute top-7 right-3 w-3 h-1 bg-[#49352F]/50 rounded-full" />
              </div>
            </div>
            <h5 className="font-serif text-lg text-[#49352F]">Bare Skin Prep</h5>
            <p className="text-xs text-[#6A5048] leading-relaxed">
              Gentle cleansing, hydrating serum infusion, and moisture lock before personalized color neutralization.
            </p>
          </div>
        </div>

        {/* Slider Handle Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#C5A15B] pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FAF7F0] border-2 border-[#C5A15B] shadow-lg flex items-center justify-center text-[#49352F] text-[10px] font-bold">
            ↔
          </div>
        </div>

        {/* Floating Quick Labels */}
        <div className="absolute bottom-3 left-3 bg-[#FAF7F0]/90 backdrop-blur-xs text-[#49352F] px-2 py-0.5 rounded text-[10px] font-medium tracking-wider pointer-events-none">
          BEFORE
        </div>
        <div className="absolute bottom-3 right-3 bg-[#33241F]/90 backdrop-blur-xs text-[#FAF7F0] px-2 py-0.5 rounded text-[10px] font-medium tracking-wider pointer-events-none">
          AFTER
        </div>
      </div>
    </div>
  );
};
