import React from 'react';

interface BeautyVisualProps {
  type: 'bridal_hero' | 'bridal_soft' | 'party_glam' | 'hd_finish' | 'side_look' | 'hair_updo' | 'studio_vanity' | 'artist_portrait';
  className?: string;
  badge?: string;
}

export const BeautyVisual: React.FC<BeautyVisualProps> = ({ type, className = '', badge }) => {
  switch (type) {
    case 'bridal_hero':
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#3A2823] via-[#49352F] to-[#271C19] text-[#FAF7F0] ${className}`}>
          {/* Subtle luxury background radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(197,161,91,0.25)_0%,transparent_70%)]" />
          
          <svg viewBox="0 0 800 600" className="w-full h-full object-cover select-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFCA98" />
                <stop offset="50%" stopColor="#C5A15B" />
                <stop offset="100%" stopColor="#9B783E" />
              </linearGradient>
              <linearGradient id="skinGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5E5D5" />
                <stop offset="50%" stopColor="#E4C8B3" />
                <stop offset="100%" stopColor="#C99E83" />
              </linearGradient>
              <linearGradient id="crimsonDupatta" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7E1D2D" />
                <stop offset="60%" stopColor="#54121E" />
                <stop offset="100%" stopColor="#300810" />
              </linearGradient>
            </defs>

            {/* Backdrop halo */}
            <circle cx="400" cy="280" r="230" fill="url(#goldGrad)" opacity="0.12" />
            <circle cx="400" cy="280" r="180" fill="none" stroke="url(#goldGrad)" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />

            {/* Traditional Indian Bridal Silhouette & Dupatta */}
            <path d="M 230 600 C 230 430, 290 350, 340 330 C 300 240, 310 130, 400 130 C 490 130, 500 240, 460 330 C 510 350, 570 430, 570 600 Z" fill="url(#crimsonDupatta)" opacity="0.9" />
            
            {/* Bridal Dupatta Drape with Gold Zari Border */}
            <path d="M 330 140 C 270 200, 240 340, 220 600 L 260 600 C 280 360, 310 240, 360 180 Z" fill="url(#goldGrad)" opacity="0.85" />
            <path d="M 470 140 C 530 200, 560 340, 580 600 L 540 600 C 520 360, 490 240, 440 180 Z" fill="url(#goldGrad)" opacity="0.85" />

            {/* Neck & Face */}
            <path d="M 370 300 C 370 350, 430 350, 430 300 Z" fill="url(#skinGlow)" />
            <ellipse cx="400" cy="250" rx="68" ry="86" fill="url(#skinGlow)" />

            {/* Jawline & Chin Soft Shadow */}
            <path d="M 345 270 C 370 335, 430 335, 455 270 Z" fill="#B7856B" opacity="0.35" />

            {/* Bridal Maang Tikka & Matha Patti */}
            <path d="M 400 145 L 400 205" stroke="url(#goldGrad)" strokeWidth="3" />
            <circle cx="400" cy="208" r="9" fill="url(#goldGrad)" />
            <circle cx="400" cy="208" r="5" fill="#7E1D2D" />
            <path d="M 345 195 Q 400 220 455 195" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" />

            {/* Delicate Eyebrows - Sculpted & Soft */}
            <path d="M 355 224 Q 375 216 390 222" fill="none" stroke="#2B1B17" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 445 224 Q 425 216 410 222" fill="none" stroke="#2B1B17" strokeWidth="3.2" strokeLinecap="round" />

            {/* Soft Defined Kohl Eyes with Champagne Lids */}
            <ellipse cx="373" cy="236" rx="14" ry="7" fill="#FAF7F0" />
            <ellipse cx="427" cy="236" rx="14" ry="7" fill="#FAF7F0" />
            {/* Iris */}
            <circle cx="373" cy="236" r="6" fill="#38241D" />
            <circle cx="427" cy="236" r="6" fill="#38241D" />
            {/* Catchlight */}
            <circle cx="371" cy="234" r="2" fill="#FFFFFF" />
            <circle cx="425" cy="234" r="2" fill="#FFFFFF" />
            {/* Eyeliner & Soft Wing */}
            <path d="M 358 236 Q 373 230 388 235" fill="none" stroke="#1D120F" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 412 235 Q 427 230 442 236" fill="none" stroke="#1D120F" strokeWidth="2.5" strokeLinecap="round" />
            {/* Champagne Shimmer Upper Lid Wash */}
            <path d="M 360 231 Q 373 224 386 231" fill="none" stroke="url(#goldGrad)" strokeWidth="2" opacity="0.8" />
            <path d="M 414 231 Q 427 224 440 231" fill="none" stroke="url(#goldGrad)" strokeWidth="2" opacity="0.8" />

            {/* Nose Contour & Highlight */}
            <path d="M 400 228 L 398 258 Q 400 262 404 260" fill="none" stroke="#B7856B" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
            {/* Traditional Nath (Bridal Nose Ring) */}
            <circle cx="394" cy="261" r="9" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
            <path d="M 388 258 Q 360 240 348 226" fill="none" stroke="url(#goldGrad)" strokeWidth="1.2" strokeDasharray="1.5 2" />

            {/* Cheeks - Rose-Brown Contour & Golden Glow */}
            <ellipse cx="355" cy="265" rx="15" ry="9" fill="#D38A73" opacity="0.35" />
            <ellipse cx="445" cy="265" rx="15" ry="9" fill="#D38A73" opacity="0.35" />
            <ellipse cx="352" cy="256" rx="8" ry="4" fill="url(#goldGrad)" opacity="0.25" />
            <ellipse cx="448" cy="256" rx="8" ry="4" fill="url(#goldGrad)" opacity="0.25" />

            {/* Velvety Neutral Rose-Brown Lips */}
            <path d="M 386 283 Q 400 279 414 283 Q 400 293 386 283 Z" fill="#9B564E" />
            <path d="M 388 284 Q 400 286 412 284 Q 400 294 388 284 Z" fill="#7C3B34" />

            {/* Kundan & Polki Bridal Choker Necklace */}
            <path d="M 350 340 Q 400 375 450 340" fill="none" stroke="url(#goldGrad)" strokeWidth="8" strokeLinecap="round" />
            <path d="M 340 360 Q 400 405 460 360" fill="none" stroke="url(#goldGrad)" strokeWidth="6" strokeLinecap="round" />
            <circle cx="400" cy="385" r="7" fill="#7E1D2D" stroke="url(#goldGrad)" strokeWidth="2" />

            {/* Sparkle highlights on jewelry */}
            <polygon points="400,200 402,206 408,208 402,210 400,216 398,210 392,208 398,206" fill="#FFF" opacity="0.9" />
            <polygon points="460,360 461,363 464,364 461,365 460,368 459,365 456,364 459,363" fill="#FFF" opacity="0.85" />
          </svg>

          {/* Luxury Frame overlay */}
          <div className="absolute inset-0 border border-[#C5A15B]/25 pointer-events-none" />
          <div className="absolute top-4 left-4 border-l border-t border-[#C5A15B]/50 w-6 h-6 pointer-events-none" />
          <div className="absolute top-4 right-4 border-r border-t border-[#C5A15B]/50 w-6 h-6 pointer-events-none" />
          <div className="absolute bottom-4 left-4 border-l border-b border-[#C5A15B]/50 w-6 h-6 pointer-events-none" />
          <div className="absolute bottom-4 right-4 border-r border-b border-[#C5A15B]/50 w-6 h-6 pointer-events-none" />

          {/* Bottom editorial title scrim */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#271C19] via-[#271C19]/80 to-transparent p-6 text-center">
            <span className="text-[11px] tracking-[0.25em] uppercase text-[#DFCA98] font-medium">Bespoke Bridal Artistry</span>
            <p className="font-serif text-lg text-[#FAF7F0] mt-1 italic">“Luminous skin, defined eyes & velvet rose lips”</p>
            <div className="mt-2 inline-flex items-center gap-2 text-xs text-[#FAF7F0]/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B]" />
              <span>Starting at ₹10,000</span>
              <span>·</span>
              <span>Jamnagar & On-Location</span>
            </div>
          </div>
        </div>
      );

    case 'party_glam':
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#2E201C] via-[#3E2C26] to-[#251A17] text-[#FAF7F0] ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(197,161,91,0.2)_0%,transparent_70%)]" />
          <svg viewBox="0 0 600 600" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="partyGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFCA98" />
                <stop offset="100%" stopColor="#A5823D" />
              </linearGradient>
              <linearGradient id="partySkin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8EDE3" />
                <stop offset="100%" stopColor="#D5AF96" />
              </linearGradient>
            </defs>
            <circle cx="300" cy="300" r="220" fill="#C5A15B" opacity="0.08" />
            {/* Elegant silhouette */}
            <path d="M 160 600 C 180 430, 240 370, 300 370 C 360 370, 420 430, 440 600 Z" fill="#201512" />
            <ellipse cx="300" cy="270" rx="65" ry="85" fill="url(#partySkin)" />
            {/* Smoky winged eye detail */}
            <path d="M 255 245 Q 275 238 290 245" fill="none" stroke="#1D120F" strokeWidth="3" strokeLinecap="round" />
            <path d="M 290 245 L 298 240" stroke="#1D120F" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 310 245 Q 325 238 345 245" fill="none" stroke="#1D120F" strokeWidth="3" strokeLinecap="round" />
            <path d="M 345 245 L 353 240" stroke="#1D120F" strokeWidth="2.5" strokeLinecap="round" />
            {/* Emerald statement earring */}
            <circle cx="230" cy="300" r="8" fill="#14532D" stroke="url(#partyGold)" strokeWidth="2" />
            <path d="M 230 308 L 230 340" stroke="url(#partyGold)" strokeWidth="2" />
            <polygon points="230,340 223,355 237,355" fill="#14532D" stroke="url(#partyGold)" strokeWidth="1.5" />
            {/* Glossy lips */}
            <path d="M 285 305 Q 300 301 315 305 Q 300 316 285 305 Z" fill="#A85751" />
          </svg>
          <div className="absolute inset-0 border border-[#C5A15B]/20 pointer-events-none" />
          {badge && (
            <div className="absolute top-3 left-3 bg-[#FAF7F0]/90 backdrop-blur-xs text-[#49352F] text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded">
              {badge}
            </div>
          )}
        </div>
      );

    case 'hair_updo':
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#2B1E1B] via-[#382622] to-[#201513] text-[#FAF7F0] ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,161,91,0.18)_0%,transparent_70%)]" />
          <svg viewBox="0 0 600 600" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#251613" />
                <stop offset="50%" stopColor="#3C241E" />
                <stop offset="100%" stopColor="#1B0F0D" />
              </linearGradient>
            </defs>
            {/* Back profile neck */}
            <path d="M 260 600 L 260 410 Q 300 425 340 410 L 340 600 Z" fill="#DDBAA2" />
            {/* Intricate low bun */}
            <circle cx="300" cy="330" r="95" fill="url(#hairGrad)" />
            {/* Swirling hair textures */}
            <path d="M 230 330 Q 300 270 370 330 Q 300 390 230 330" fill="none" stroke="#4A312A" strokeWidth="6" opacity="0.7" />
            <path d="M 250 350 Q 300 310 350 350" fill="none" stroke="#5C3D34" strokeWidth="5" opacity="0.6" />
            {/* Fresh Jasmine Gajra Garland Woven Around Bun */}
            <g fill="#FFFDF8" stroke="#E2D7C5" strokeWidth="1">
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (i * 20 * Math.PI) / 180;
                const cx = 300 + 88 * Math.cos(angle);
                const cy = 330 + 88 * Math.sin(angle);
                return (
                  <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 8 : 6.5} />
                );
              })}
            </g>
            {/* Golden Pins with Pearls */}
            <circle cx="300" cy="330" r="6" fill="#C5A15B" />
            <circle cx="280" cy="315" r="4.5" fill="#E8DCCB" />
            <circle cx="320" cy="315" r="4.5" fill="#E8DCCB" />
          </svg>
          <div className="absolute inset-0 border border-[#C5A15B]/20 pointer-events-none" />
          {badge && (
            <div className="absolute top-3 left-3 bg-[#FAF7F0]/90 backdrop-blur-xs text-[#49352F] text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded">
              {badge}
            </div>
          )}
        </div>
      );

    case 'side_look':
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#2E2428] via-[#3D2C32] to-[#251A1F] text-[#FAF7F0] ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(219,180,188,0.2)_0%,transparent_70%)]" />
          <svg viewBox="0 0 600 600" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="300" cy="270" rx="64" ry="84" fill="#E8CEBE" />
            <path d="M 180 600 C 200 450, 240 390, 300 390 C 360 390, 400 450, 420 600 Z" fill="#4A3440" />
            {/* Pastel Lilac & Rose tones */}
            <ellipse cx="265" cy="265" rx="14" ry="8" fill="#DFA3B0" opacity="0.4" />
            <ellipse cx="335" cy="265" rx="14" ry="8" fill="#DFA3B0" opacity="0.4" />
            {/* Delicate fresh lashes & smile */}
            <path d="M 255 242 Q 270 236 285 242" fill="none" stroke="#25161A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 315 242 Q 330 236 345 242" fill="none" stroke="#25161A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 288 304 Q 300 310 312 304" fill="none" stroke="#8E4856" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 border border-[#C5A15B]/20 pointer-events-none" />
          {badge && (
            <div className="absolute top-3 left-3 bg-[#FAF7F0]/90 backdrop-blur-xs text-[#49352F] text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded">
              {badge}
            </div>
          )}
        </div>
      );

    case 'artist_portrait':
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F4EFE6] to-[#E8DCCB] text-[#49352F] ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(197,161,91,0.25)_0%,transparent_70%)]" />
          <svg viewBox="0 0 600 650" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="portraitGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFCA98" />
                <stop offset="100%" stopColor="#A5823D" />
              </linearGradient>
            </defs>
            {/* Elegant editorial frame */}
            <rect x="25" y="25" width="550" height="600" fill="none" stroke="#C5A15B" strokeWidth="1.5" opacity="0.5" />
            <rect x="40" y="40" width="520" height="570" fill="none" stroke="#E8DCCB" strokeWidth="1" />
            {/* Artist silhouette with styling brush */}
            <path d="M 170 650 C 190 480, 240 430, 300 430 C 360 430, 410 480, 430 650 Z" fill="#49352F" />
            <ellipse cx="300" cy="290" rx="70" ry="92" fill="#E8CEBE" />
            {/* Soft hair cascade */}
            <path d="M 220 290 Q 230 190 300 180 Q 370 190 380 290 Q 340 240 300 240 Q 260 240 220 290" fill="#2B1B17" />
            {/* Professional makeup brush in hand */}
            <path d="M 400 470 L 330 380" stroke="url(#portraitGold)" strokeWidth="6" strokeLinecap="round" />
            <polygon points="325,375 315,360 335,365" fill="#49352F" />
            <circle cx="320" cy="365" r="4" fill="#C5A15B" />
          </svg>
          <div className="absolute bottom-6 inset-x-6 text-center bg-[#FAF7F0]/90 backdrop-blur-xs p-4 border border-[#E8DCCB]">
            <p className="font-serif text-lg tracking-wide text-[#49352F] font-semibold">Anjum</p>
            <p className="text-xs text-[#9B6D59] tracking-wider uppercase mt-0.5">Makeup & Hair Artist · Jamnagar</p>
          </div>
        </div>
      );

    case 'studio_vanity':
    default:
      return (
        <div className={`relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F4EFE6] to-[#E8DCCB] text-[#49352F] ${className}`}>
          <svg viewBox="0 0 600 450" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            {/* Table surface */}
            <rect x="0" y="320" width="600" height="130" fill="#DFCBB5" />
            <line x1="0" y1="320" x2="600" y2="320" stroke="#C5A15B" strokeWidth="3" />
            {/* Illuminated Vanity Mirror */}
            <ellipse cx="300" cy="180" rx="130" ry="120" fill="#FFFFFF" stroke="#C5A15B" strokeWidth="4" />
            <ellipse cx="300" cy="180" rx="120" ry="110" fill="#FAF7F0" />
            {/* Professional brushes in gold cylinder */}
            <rect x="140" y="270" width="45" height="60" rx="4" fill="#C5A15B" />
            <line x1="150" y1="270" x2="140" y2="200" stroke="#33241F" strokeWidth="4" />
            <line x1="162" y1="270" x2="162" y2="185" stroke="#33241F" strokeWidth="5" />
            <line x1="174" y1="270" x2="184" y2="195" stroke="#33241F" strokeWidth="4" />
            {/* Foundation bottles */}
            <rect x="410" y="260" width="30" height="65" rx="3" fill="#D9B79B" stroke="#C5A15B" strokeWidth="1.5" />
            <rect x="418" y="245" width="14" height="15" fill="#49352F" />
            <rect x="450" y="275" width="26" height="50" rx="3" fill="#EDD5C0" stroke="#C5A15B" strokeWidth="1.5" />
          </svg>
          <div className="absolute inset-0 border border-[#C5A15B]/20 pointer-events-none" />
        </div>
      );
  }
};
