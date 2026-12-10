import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Camera, ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import { GalleryItem } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

interface LiquidGlassCircleCarouselProps {
  items: GalleryItem[];
  onOpenLightbox: (index: number) => void;
}

/**
 * Orbital liquid-glass photo carousel with interactive deck rotation,
 * swipe/click selection, and auto-play sequencing.
 */
export function LiquidGlassCircleCarousel({
  items,
  onOpenLightbox,
}: LiquidGlassCircleCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  const goToNext = useCallback(() => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const goToPrev = useCallback(() => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!isPlaying || items.length <= 1) return;
    const timer = window.setInterval(goToNext, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, items.length, goToNext]);

  if (items.length === 0) return null;

  const safeIndex = activeIndex % items.length;
  const activeItem = items[safeIndex];

  return (
    <div
      className="relative w-full bg-transparent overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 pb-5 sm:pb-6"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Subtle Light Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 w-64 h-64 rounded-full bg-[#DCE9F8]/45 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-[#FFEAD8]/45 blur-[100px]"
      />

      {/* Orbital Stage */}
      <div className="relative h-[240px] sm:h-[310px] lg:h-[360px] xl:h-[395px] flex items-center justify-center select-none overflow-hidden">
        {items.map((item, idx) => {
          const total = items.length;
          let delta = idx - safeIndex;
          if (total > 2) {
            if (delta > total / 2) delta -= total;
            if (delta < -total / 2) delta += total;
          }

          const absDelta = Math.abs(delta);
          const isCenter = delta === 0;
          const isVisible = absDelta <= 3;

          const angle = delta * 0.44;
          const x = Math.sin(angle) * 430;
          const y = (1 - Math.cos(angle)) * 110;
          const scale = Math.max(0.68, 1 - absDelta * 0.13);
          const rotate = delta * 7;
          const opacity = !isVisible ? 0 : Math.max(0.32, 1 - absDelta * 0.24);
          const zIndex = 30 - absDelta;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => {
                if (isCenter) {
                  onOpenLightbox(idx);
                } else {
                  setActiveIndex(idx);
                }
              }}
              animate={{
                x,
                y,
                scale,
                rotate,
                opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
                mass: 0.85,
              }}
              style={{ zIndex }}
              aria-label={
                isCenter ? `Open ${item.title} in viewer` : `Focus ${item.title}`
              }
              className={`group absolute w-[280px] sm:w-[400px] lg:w-[500px] xl:w-[560px] aspect-[16/10] rounded-3xl p-2 backdrop-blur-xl transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-[#CF2514] ${
                isCenter
                  ? 'bg-white/85 border border-white shadow-[0_24px_60px_rgba(15,23,42,0.18),0_0_28px_rgba(207, 37, 20,0.20)] cursor-pointer'
                  : 'bg-white/65 border border-slate-200/80 shadow-[0_14px_34px_rgba(15,23,42,0.12)] cursor-pointer hover:bg-white/80'
              } ${!isVisible ? 'pointer-events-none' : ''}`}
            >
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0B1726]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackTitle={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/85 via-[#0B1726]/10 to-transparent"
                />

                {isCenter && (
                  <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                )}

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1726]/75 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white truncate">
                    <Camera className="w-3 h-3 text-[#E64838] shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.title}</span>
                  </span>
                  {isCenter && (
                    <span className="px-2 py-0.5 rounded-full bg-[#CF2514]/90 text-[10px] font-semibold text-white shrink-0">
                      {item.category}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Liquid-Glass Orbital Controls */}
      <div className="relative z-40 mt-2 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-semibold text-[#0F223A] truncate">
            {activeItem.title}
          </p>
          <p className="text-[11px] text-[#475569] truncate">
            {activeItem.caption}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-[#475569] tabular-nums mr-1">
            {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause orbital carousel' : 'Play orbital carousel'}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 shadow-xs text-[#0F223A] inline-flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous photo"
            className="w-9 h-9 rounded-full bg-white hover:bg-[#CF2514] border border-slate-200/90 hover:border-[#CF2514] shadow-xs text-[#0F223A] hover:text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next photo"
            className="w-9 h-9 rounded-full bg-white hover:bg-[#CF2514] border border-slate-200/90 hover:border-[#CF2514] shadow-xs text-[#0F223A] hover:text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
