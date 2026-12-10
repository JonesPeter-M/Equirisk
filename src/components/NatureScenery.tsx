import React from 'react';

export const RollingHillsFooter: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Layer 1: Distant Light Sage Rolling Hills */}
        <path
          d="M0,130 C240,70 480,120 720,80 C960,40 1200,90 1440,60 L1440,220 L0,220 Z"
          fill="#D8E6D5"
          opacity="0.9"
        />
        {/* Layer 2: Mid Hills with Trees */}
        <path
          d="M0,150 C180,110 360,160 560,120 C780,80 1020,140 1240,110 C1360,95 1410,120 1440,125 L1440,220 L0,220 Z"
          fill="#74A882"
        />
        {/* Trees */}
        <circle cx="210" cy="120" r="14" fill="#2D6A4F" />
        <circle cx="228" cy="116" r="18" fill="#1B4332" />
        <circle cx="248" cy="122" r="13" fill="#2D6A4F" />
        <rect x="226" y="132" width="4" height="12" fill="#1B4332" rx="1.5" />

        <polygon points="450,112 438,138 462,138" fill="#2D6A4F" />
        <polygon points="450,124 435,148 465,148" fill="#1B4332" />
        <rect x="448" y="148" width="4" height="8" fill="#1B4332" rx="1" />

        <circle cx="875" cy="100" r="15" fill="#2D6A4F" />
        <circle cx="895" cy="95" r="19" fill="#1B4332" />
        <circle cx="915" cy="102" r="13" fill="#2D6A4F" />
        <rect x="893" y="112" width="4" height="14" fill="#1B4332" rx="1.5" />

        <polygon points="1180,88 1168,114 1192,114" fill="#2D6A4F" />
        <polygon points="1180,102 1164,126 1196,126" fill="#1B4332" />
        <rect x="1178" y="126" width="4" height="10" fill="#1B4332" rx="1" />

        {/* Layer 3: Foreground Deep Forest Green */}
        <path
          d="M0,175 C300,140 620,195 920,150 C1140,120 1320,165 1440,160 L1440,220 L0,220 Z"
          fill="#2D6A4F"
        />
        <path
          d="M0,195 C260,175 520,205 780,185 C1080,160 1300,195 1440,180 L1440,220 L0,220 Z"
          fill="#1B4332"
        />
      </svg>
    </div>
  );
};

export const FlatVectorCloud: React.FC<{
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  opacity?: number;
}> = ({ className = '', size = 'md', opacity = 0.85 }) => {
  const widthMap = {
    sm: 'w-20 sm:w-28',
    md: 'w-36 sm:w-48',
    lg: 'w-56 sm:w-72',
  };

  return (
    <div className={`pointer-events-none select-none inline-block ${widthMap[size]} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 120 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xs"
        style={{ opacity }}
      >
        <path
          d="M24 38H96C105.941 38 114 29.941 114 20C114 10.059 105.941 2 96 2C93.6 2 91.3 2.5 89.2 3.4C84.8 -0.8 78.4 -1 73 1.5C69.4 3.2 66.8 6.5 66 10.2C62.5 7.6 57.8 7.2 53.8 9.2C50.2 11 47.8 14.5 47.4 18.5C44.8 17.5 41.9 17 39 17C29.6 17 22 24.6 22 34C22 34.7 22.1 35.4 22.2 36C22.8 37.2 23.3 37.7 24 38Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
