import React, { useState, useEffect } from 'react';

interface AppLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  customLogoUrl?: string | null;
  showText?: boolean;
  textClassName?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  size = 'md',
  className = '',
  customLogoUrl,
  showText = false,
  textClassName = '',
}) => {
  const [logoSrc, setLogoSrc] = useState<string | null>(customLogoUrl || null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (customLogoUrl !== undefined) {
      setLogoSrc(customLogoUrl);
      setImgError(false);
      return;
    }
    try {
      const stored = localStorage.getItem('equirisk_custom_logo');
      if (stored) {
        setLogoSrc(stored);
        setImgError(false);
      }
    } catch {
      // ignore
    }
  }, [customLogoUrl]);

  const dimensionMap = {
    xs: 'w-6 h-6',
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    hero: 'w-24 h-24',
  };

  const iconSizeClass = dimensionMap[size] || dimensionMap.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className={`relative flex items-center justify-center rounded-2xl overflow-hidden shrink-0 transition-transform duration-200 hover:scale-105 ${iconSizeClass}`}>
        {logoSrc && !imgError ? (
          <img
            src={logoSrc}
            alt="EquiRisk Emblem"
            className="w-full h-full object-contain rounded-2xl bg-white border border-[#D8E6D5] p-1 shadow-xs"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#1B4332] rounded-2xl shadow-sm border border-[#D8E6D5]/60 group">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[82%] h-[82%] relative z-10"
              aria-label="EquiRisk Shield Emblem"
            >
              {/* Outer Shield Hexagon with Leaf Contours */}
              <path
                d="M24 4L40 10V23C40 33 33 41 24 44C15 41 8 33 8 23V10L24 4Z"
                fill="url(#equirisk-shield-grad)"
                stroke="#D8E6D5"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Climate River / Wave Overlay */}
              <path
                d="M13 25C16 22 19 28 24 25C29 22 32 28 35 25"
                stroke="#FAF8F1"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Equity Balance Beam */}
              <line
                x1="15"
                y1="17"
                x2="33"
                y2="17"
                stroke="#D8E6D5"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="24" cy="17" r="2.2" fill="#FAF8F1" />
              {/* Left Scale Leaf */}
              <path d="M17 17L14 23H20L17 17Z" fill="#A3C9A8" />
              {/* Right Scale Leaf */}
              <path d="M31 17L28 23H34L31 17Z" fill="#D8E6D5" />
              {/* Center Sprout */}
              <circle cx="24" cy="33" r="2.8" fill="#D8E6D5" />
              <defs>
                <linearGradient id="equirisk-shield-grad" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1B4332" />
                  <stop stopColor="#2D6A4F" />
                  <stop stopColor="#1B4332" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>

      {showText && (
        <div className={`flex flex-col text-left ${textClassName}`}>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#1B4332]">
              EquiRisk
            </span>
            <span className="text-xs px-2 py-0.5 rounded-md bg-[#D8E6D5] text-[#1B4332] font-bold border border-[#2D6A4F]/20">
              DSS
            </span>
          </div>
          <span className="text-xs text-[#53635A] leading-tight font-medium">
            Tamil Nadu Climate Equity System
          </span>
        </div>
      )}
    </div>
  );
};
