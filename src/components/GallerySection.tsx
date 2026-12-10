import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';
import { LiquidGlassCircleCarousel } from './LiquidGlassCircleCarousel';

interface GallerySectionProps {
  showExtended?: boolean;
  onBackHome?: () => void;
}

export function GallerySection({
  showExtended = false,
  onBackHome,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full bg-white"
    >
      {showExtended && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border-b border-white/10 overflow-hidden"
        >
          {/* Subtle Architectural Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />

          {/* Ambient Warm Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#CF2514]/14 blur-[90px]"
          />

          <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10 lg:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400"
                >
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#CF2514] rounded-xs"
                  >
                    Home
                  </button>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#E64838] font-semibold">Gallery</span>
                </nav>

                {onBackHome && (
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-[11px] font-medium text-slate-200 transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                    Back to Home
                  </button>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
                Gallery
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                Inside Adarsh Plastek: our works, machines and products.
              </p>
            </div>

            {/* Right-Side Faded Realistic Automated Production Photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-[45%] max-w-[560px] overflow-hidden"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.92) 100%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.92) 100%)',
              }}
            >
              <img
                src="/src/assets/images/hero_automated_production_1796705663823.jpg"
                alt=""
                className="w-full h-full object-cover object-center opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091422]/80 via-transparent to-[#0D1B2E]/55" />
            </div>
          </div>
        </motion.div>
      )}

      {/* Full-Width Gallery Section */}
      <div className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />

          <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-10 pt-5 sm:pt-6 pb-2">
            {!showExtended && (
              <div className="mb-4">
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                    Facility &amp; Operations Gallery
                  </p>
                </div>
                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F223A]">
                  Inside Our <span className="text-[#CF2514]">Manufacturing Environment</span>
                </h2>
              </div>
            )}

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Gallery category filters"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`relative z-10 px-4 py-1.5 text-xs sm:text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#CF2514] ${isActive
                      ? 'text-white'
                      : 'bg-[#FFF0E5] text-[#CF2514] hover:bg-[#FFE0C7]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-active-filter"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#0F223A] shadow-sm"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full-Width Edge-to-Edge Liquid-Glass Orbital Circle Carousel */}
          <LiquidGlassCircleCarousel
            items={filteredItems}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0B1726]/90 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-[#0F223A] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex-1 min-h-0 h-[56vh] sm:h-[64vh] bg-[#08111D] flex items-center justify-center">
              <ImageWithFallback
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery viewer"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0B1726]/85 border border-white/20 text-white hover:bg-[#CF2514] hover:border-[#CF2514] inline-flex items-center justify-center transition-colors z-10"
              >
                <X className="w-4.5 h-4.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0B1726]/85 border border-white/20 text-white hover:bg-[#CF2514] hover:border-[#CF2514] inline-flex items-center justify-center transition-colors z-10"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0B1726]/85 border border-white/20 text-white hover:bg-[#CF2514] hover:border-[#CF2514] inline-flex items-center justify-center transition-colors z-10"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="shrink-0 px-5 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0F223A] border-t border-white/10 text-white">
              <div>
                <p className="text-xs font-medium text-[#E64838]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold mt-0.5">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
