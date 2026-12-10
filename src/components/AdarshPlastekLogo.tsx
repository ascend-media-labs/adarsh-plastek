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
  const logoSrc =
    originalLogoSrc ||
    (isFooter
      ? '/src/assets/images/logo_stacked_footer.png'
      : '/src/assets/images/logo_horizontal.png');

  return (
    <div className="inline-flex items-center shrink-0 select-none">
      <img
        src={logoSrc}
        alt="ADARSH PLASTEK — Plastic Injection Moulding Processors"
        referrerPolicy="no-referrer"
        className={
          isFooter
            ? 'h-24 sm:h-28 w-auto object-contain'
            : 'h-10 sm:h-11 xl:h-12 w-auto object-contain'
        }
      />
    </div>
  );
};
