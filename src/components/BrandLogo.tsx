import React from 'react';

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  light?: boolean;
}

/**
 * Smart Fuel Network authentic brand mark:
 * Combines a fuel droplet, a sage location-pin core, and vertical road-lane markings.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showWordmark = true,
  light = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="42"
        viewBox="0 0 68 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="Smart Fuel Network Mark"
      >
        <defs>
          <linearGradient id="dropletFill" x1="34" y1="2" x2="34" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#253135' : '#1E272B'} />
            <stop offset="100%" stopColor={light ? '#151D20' : '#0F1517'} />
          </linearGradient>
          <linearGradient id="dropletStroke" x1="10" y1="6" x2="58" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9CC17E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7B9468" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {/* Droplet Silhouette */}
        <path
          d="M34 3C34 3 6 37.5 6 54.5C6 69.964 18.536 81 34 81C49.464 81 62 69.964 62 54.5C62 37.5 34 3 34 3Z"
          fill="url(#dropletFill)"
          stroke="url(#dropletStroke)"
          strokeWidth="2.4"
        />
        {/* Location-pin sage dot */}
        <circle cx="34" cy="36" r="5.5" fill="#9CC17E" />
        {/* Road-lane markings */}
        <rect x="21" y="51" width="4.4" height="17" rx="2.2" fill="#E8EAE3" opacity="0.92" />
        <rect x="31.8" y="56" width="4.4" height="12" rx="2.2" fill="#9CC17E" />
        <rect x="42.6" y="51" width="4.4" height="17" rx="2.2" fill="#E8EAE3" opacity="0.92" />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-sm sm:text-base font-bold tracking-[0.14em] ${
              light ? 'text-alabaster-50' : 'text-obsidian-900'
            }`}
          >
            SMART FUEL
          </span>
          <span
            className={`font-mono text-[9px] tracking-[0.34em] mt-1 ${
              light ? 'text-sage-400' : 'text-sage-600'
            }`}
          >
            NETWORK
          </span>
        </div>
      )}
    </div>
  );
};
