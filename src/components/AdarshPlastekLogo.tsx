import React from 'react';

interface AdarshPlastekLogoProps {
  variant?: 'navbar' | 'footer';
  /**
   * Drop your original logo file in /public/original-logo.png (or import from src/assets)
   * and pass it here to render the exact original raster/vector asset without modification.
   */
  originalLogoSrc?: string;
}

export const AdarshPlastekLogo: React.FC<AdarshPlastekLogoProps> = ({
  variant = 'navbar',
  originalLogoSrc,
}) => {
  const isFooter = variant === 'footer';

  if (originalLogoSrc) {
    return (
      <div className="inline-flex items-center shrink-0">
        <img
          src={originalLogoSrc}
          alt="ADARSH PLASTEK — Plastic Injection Moulding Since 1999"
          referrerPolicy="no-referrer"
          className={
            isFooter
              ? 'h-12 w-auto object-contain'
              : 'h-10 sm:h-11 w-auto object-contain'
          }
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      {/* Geometric AP Emblem Placeholder — Swap via originalLogoSrc prop with your uploaded logo file */}
      <svg
        width={isFooter ? 42 : 36}
        height={isFooter ? 42 : 36}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="6"
          fill={isFooter ? '#1E3347' : '#0F223A'}
          stroke={isFooter ? '#2D4863' : '#0F223A'}
          strokeWidth="1.5"
        />
        <path
          d="M9 32L16.2 12H20.4L24.5 23.4L20.8 25.2L18.3 17.6L14.9 27.5H20.1L18.8 32H9Z"
          fill="#FFFFFF"
        />
        <path
          d="M23.5 12H31.2C34.4 12 36.5 14 36.5 17.1C36.5 20.2 34.4 22.3 31.2 22.3H27.8V32H23.5V12ZM27.8 15.6V18.7H30.5C31.7 18.7 32.4 18.1 32.4 17.1C32.4 16.2 31.7 15.6 30.5 15.6H27.8Z"
          fill={isFooter ? '#D9570B' : '#FF6200'}
        />
      </svg>

      {isFooter ? (
        <div className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap leading-none">
            ADARSH PLASTEK
          </span>
          <span className="mt-1.5 text-[11px] font-medium tracking-[0.12em] text-slate-300 whitespace-nowrap">
            PLASTIC INJECTION MOULDING · SINCE 1999
          </span>
        </div>
      ) : (
        <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F223A] whitespace-nowrap leading-none">
          ADARSH <span className="text-[#FF6200]">PLASTEK</span>
        </span>
      )}
    </div>
  );
};
