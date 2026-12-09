import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/companyData';
import { FlipReveal, FlipRevealItem } from './FlipReveal';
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
      className={
        showExtended
          ? 'bg-white border-b border-slate-100'
          : 'py-5 sm:py-6 bg-white border-b border-slate-100'
      }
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
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#FF6200]/14 blur-[90px]"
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
                    className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6200] rounded-xs"
                  >
                    Home
                  </button>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#FF8A3D] font-semibold">Gallery</span>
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

            {/* Right Blueprint Line-Art Illustration */}
            <div className="hidden md:block shrink-0" aria-hidden="true">
              <svg
                width="320"
                height="112"
                viewBox="0 0 320 112"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-90"
              >
                <line x1="8" y1="100" x2="312" y2="100" stroke="#475569" strokeWidth="1.2" />
                <rect x="34" y="64" width="28" height="20" stroke="#FF6200" strokeWidth="1.5" fill="#FF6200" fillOpacity="0.08" />
                <rect x="92" y="64" width="28" height="20" stroke="#475569" strokeWidth="1.2" />
                <rect x="148" y="64" width="24" height="36" stroke="#475569" strokeWidth="1.2" />
                <rect x="196" y="16" width="20" height="84" stroke="#475569" strokeWidth="1.2" />
                <rect x="234" y="52" width="66" height="48" stroke="#475569" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </motion.div>
      )}

      <div
        className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 space-y-6 ${showExtended ? 'py-5 sm:py-6' : ''
          }`}
      >

        {/* Main Gallery Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />

          <div className="relative z-10">
            {!showExtended && (
              <div className="mb-4">
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                    Facility &amp; Operations Gallery
                  </p>
                </div>
                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F223A]">
                  Inside Our <span className="text-[#FF6200]">Manufacturing Environment</span>
                </h2>
              </div>
            )}

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Gallery category filters"
              className="flex flex-wrap gap-2 mb-5 sm:mb-6"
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
                    className={`relative z-10 px-4 py-1.5 text-xs sm:text-[13px] font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6200] ${isActive
                      ? 'text-white'
                      : 'bg-[#FFF0E5] text-[#C8530A] hover:bg-[#FFE0C7]'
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

            {/* Liquid-Glass Orbital Circle Carousel */}
            <LiquidGlassCircleCarousel
              items={filteredItems}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />

            {/* Bento Gallery Grid with GSAP FlipReveal */}
            <FlipReveal
              keys={[activeCategory]}
              showClass="block"
              hideClass="hidden"
              className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {GALLERY_ITEMS.map((item) => {
                const filteredIdx = filteredItems.findIndex((f) => f.id === item.id);
                let spanClass = '';
                if (activeCategory === 'All') {
                  spanClass = item.wide ? 'sm:col-span-2 lg:col-span-2' : '';
                } else if (filteredItems.length === 1) {
                  spanClass = 'sm:col-span-2 lg:col-span-4';
                } else if (filteredItems.length === 2) {
                  spanClass = 'sm:col-span-1 lg:col-span-2';
                } else if (filteredItems.length === 3 && filteredIdx === 0) {
                  spanClass = 'sm:col-span-2 lg:col-span-2';
                }

                return (
                  <FlipRevealItem
                    key={item.id}
                    flipKey={item.category}
                    className={spanClass}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (filteredIdx !== -1) {
                          setLightboxIndex(filteredIdx);
                        }
                      }}
                      className="group relative w-full text-left rounded-2xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-sm hover:shadow-[0_14px_32px_rgba(15,23,42,0.18)] hover:-translate-y-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#FF6200] h-56 sm:h-64 lg:h-72"
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle={item.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/80 via-[#0B1726]/10 to-transparent"
                      />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0F223A] opacity-0 group-hover:opacity-100 inline-flex items-center justify-center transition-opacity duration-200 shadow-sm">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white max-w-[calc(100%-1.5rem)]">
                        <Camera className="w-3 h-3 text-[#FF8A3D] shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.title}</span>
                      </span>
                    </button>
                  </FlipRevealItem>
                );
              })}
            </FlipReveal>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1726]/90 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0F223A] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <ImageWithFallback
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery viewer"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#0B1726]/80 text-white hover:bg-[#FF6200] inline-flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1726]/80 text-white hover:bg-[#FF6200] inline-flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1726]/80 text-white hover:bg-[#FF6200] inline-flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0F223A] text-white">
              <div>
                <p className="text-xs font-medium text-[#FF8A3D]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-display text-lg font-bold mt-0.5">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
