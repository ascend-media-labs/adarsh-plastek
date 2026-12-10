import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroCarouselProps {
  onNavigate: (sectionId: string) => void;
}

const SLIDE_DURATION_MS = 6000;
const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

function splitHeadline(headline: string): [string, string] {
  const dotIndex = headline.indexOf('. ');
  if (dotIndex === -1) return [headline, ''];
  return [headline.slice(0, dotIndex + 1), headline.slice(dotIndex + 2)];
}

export function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((nextIndex: number) => {
    setCurrentIndex((prev) => {
      if (nextIndex === prev) return prev;
      setDirection(nextIndex > prev ? 1 : -1);
      return nextIndex;
    });
  }, []);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const currentSlide = HERO_SLIDES[currentIndex];
  const [headlineFirst, headlineSecond] = splitHeadline(currentSlide.headline);

  return (
    <section
      id="hero"
      aria-label="ADARSH PLASTEK Manufacturing Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-auto lg:h-[calc(100svh-5.625rem)] lg:min-h-[440px] bg-[#EEF4FB] overflow-hidden"
    >
      {/* Right Side: Full-Bleed Animated Image Carousel (Diagonal Wipe + Zoom) */}
      <div className="absolute inset-0 lg:left-[38%] overflow-hidden bg-[#0F223A]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{
              clipPath: 'polygon(100% 0%, 100% 0%, 72% 100%, 72% 100%)',
              scale: 1.12,
              opacity: 0.85,
            }}
            animate={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              scale: 1.01,
              opacity: 1,
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.45, ease: EASE_PREMIUM },
            }}
            transition={{
              clipPath: { duration: 0.85, ease: EASE_PREMIUM },
              opacity: { duration: 0.6, ease: EASE_PREMIUM },
              scale: { duration: 6.2, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={currentSlide.image}
              alt={currentSlide.alt}
              loading="eager"
              className="w-full h-full object-cover object-center"
              fallbackTitle={currentSlide.captionLabel}
            />
          </motion.div>
        </AnimatePresence>

        {/* Mobile/Tablet readability scrim */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#EEF4FB]/95 via-[#EEF4FB]/88 to-[#EEF4FB]/70"
        />
      </div>

      {/* Desktop Left Panel Background + Curved Orange & Navy Ribbon Divider */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[60%] pointer-events-none z-10"
      >
        <svg
          viewBox="0 0 860 600"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="heroLeftBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DDEAF8" />
              <stop offset="48%" stopColor="#F2F7FD" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <radialGradient id="heroCoolGlow" cx="18%" cy="15%" r="55%">
              <stop offset="0%" stopColor="#C4DCF5" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E6EFF9" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heroWarmGlow" cx="72%" cy="85%" r="48%">
              <stop offset="0%" stopColor="#FFD9BE" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroCornerFold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8DDF3" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#EEF4FB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveSweep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D8E8F8" stopOpacity="0.2" />
            </linearGradient>
            <pattern
              id="heroPrecisionGrid"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="#0F223A"
                strokeWidth="0.7"
                strokeOpacity="0.045"
              />
              <circle cx="0" cy="0" r="1" fill="#0F223A" fillOpacity="0.07" />
            </pattern>
            <clipPath id="heroLeftClip">
              <path d="M 0 0 L 748 0 C 708 225, 675 430, 594 600 L 0 600 Z" />
            </clipPath>
          </defs>

          {/* Dark Navy + Vibrant Orange Curved Divider (Smooth Diagonal Reveal) */}
          <motion.g
            initial={{ clipPath: 'polygon(20% 0%, 100% 0%, 100% 0%, 0% 0%)', opacity: 0 }}
            animate={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE_PREMIUM }}
          >
            {/* Dark Navy Outer Accent Curve */}
            <path
              d="M 0 0 L 792 0 C 742 225, 705 425, 618 600 L 0 600 Z"
              fill="#142B47"
            />

            {/* Vibrant Orange Curved Ribbon */}
            <path
              d="M 0 0 L 784 0 C 734 225, 696 425, 608 600 L 0 600 Z"
              fill="#CF2514"
            />
          </motion.g>

          {/* Main Light Left Panel */}
          <path
            d="M 0 0 L 748 0 C 708 225, 675 430, 594 600 L 0 600 Z"
            fill="url(#heroLeftBg)"
          />

          {/* Layered Premium Depth Inside Left Panel */}
          <g clipPath="url(#heroLeftClip)">
            <rect width="800" height="600" fill="url(#heroPrecisionGrid)" />
            <rect width="800" height="600" fill="url(#heroCoolGlow)" />
            <rect width="800" height="600" fill="url(#heroWarmGlow)" />

            {/* Soft Sweeping Architectural Curves */}
            <path
              d="M -40 420 C 180 340, 390 480, 680 310 L 760 620 L -40 620 Z"
              fill="url(#heroWaveSweep)"
            />
            <path
              d="M 480 -20 C 440 190, 560 360, 660 610"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="42"
              strokeOpacity="0.45"
            />

            {/* Subtle Precision Concentric Arcs */}
            <circle
              cx="650"
              cy="120"
              r="185"
              fill="none"
              stroke="#0F223A"
              strokeWidth="1"
              strokeOpacity="0.06"
              strokeDasharray="4 6"
            />
            <circle
              cx="650"
              cy="120"
              r="255"
              fill="none"
              stroke="#CF2514"
              strokeWidth="1"
              strokeOpacity="0.09"
            />

            {/* Subtle Top-Left Geometric Highlight */}
            <polygon points="0,0 165,0 0,245" fill="url(#heroCornerFold)" />
          </g>
        </svg>
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-20 lg:h-full w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col justify-between gap-5 lg:gap-0 py-6 sm:py-8 lg:py-10">
        <div className="flex-1 flex items-center">
          <div className="w-full lg:max-w-[54%] xl:max-w-[52%]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {/* 1. Small Subtitle First Fade-In */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0, ease: EASE_PREMIUM }}
                  className="inline-flex items-center gap-3 mb-3.5 sm:mb-4"
                >
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#2A3F57] uppercase">
                    {COMPANY_INFO.tagline}
                  </span>
                  <span className="hidden sm:inline-block w-10 h-[2px] bg-[#CF2514] rounded-full" />
                </motion.div>

                {/* 2. Main Heading Line-by-Line Slide-Up */}
                <h1
                  className="font-display font-bold tracking-tight leading-[1.08] mb-4 sm:mb-5"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.35rem)' }}
                >
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ opacity: 0, y: '100%' }}
                      animate={{ opacity: 1, y: '0%' }}
                      transition={{ duration: 0.45, delay: 0.14, ease: EASE_PREMIUM }}
                      className="block text-[#0F223A]"
                    >
                      {headlineFirst}
                    </motion.span>
                  </span>
                  {headlineSecond && (
                    <span className="block overflow-hidden mt-0.5">
                      <motion.span
                        initial={{ opacity: 0, y: '100%' }}
                        animate={{ opacity: 1, y: '0%' }}
                        transition={{ duration: 0.45, delay: 0.28, ease: EASE_PREMIUM }}
                        className="block text-[#CF2514]"
                      >
                        {headlineSecond}
                      </motion.span>
                    </span>
                  )}
                </h1>

                {/* 3. Description Fade-Up */}
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.42, ease: EASE_PREMIUM }}
                  className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-lg mb-6 sm:mb-7"
                >
                  {currentSlide.description}
                </motion.p>

                {/* 4. Buttons Appear Last (completes at 1000ms) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.58, ease: EASE_PREMIUM }}
                  className="flex flex-wrap items-center gap-3.5 sm:gap-5"
                >
                  <a
                    href="#capabilities"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('capabilities');
                    }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-[#CF2514] hover:bg-[#B01E10] rounded-full shadow-[0_8px_22px_rgba(207, 37, 20,0.28)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F223A]"
                  >
                    <span>Explore Our Capabilities</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex items-center justify-center px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-semibold text-[#0F223A] bg-white/80 hover:bg-white border border-slate-300/80 hover:border-[#CF2514]/70 hover:text-[#CF2514] rounded-full shadow-xs transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CF2514]"
                  >
                    Get a Quote
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Minimal Bottom Carousel Controls (Left-Aligned) */}
        <div className="flex items-center justify-start gap-4 sm:gap-5 pt-1 lg:pt-3 pr-14 sm:pr-0">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide controls">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${index + 1}: ${slide.captionLabel}`}
                  onClick={() => goToSlide(index)}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#CF2514] ${isActive ? 'w-10 bg-slate-300' : 'w-2.5 bg-slate-300/80 hover:bg-slate-400'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${slide.id}-dot-${isPaused ? 'paused' : 'playing'}`}
                      initial={{ width: '0%' }}
                      animate={{ width: isPaused ? '35%' : '100%' }}
                      transition={{
                        duration: isPaused ? 0.3 : SLIDE_DURATION_MS / 1000,
                        ease: 'linear',
                      }}
                      className="absolute inset-y-0 left-0 bg-[#CF2514] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs font-medium text-[#475569] tabular-nums">
            0{currentIndex + 1} / 0{HERO_SLIDES.length} · {currentSlide.captionLabel}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-slate-300/90 bg-white/80 text-[#0F223A] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#CF2514]"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-slate-300/90 bg-white/80 text-[#0F223A] hover:bg-[#CF2514] hover:border-[#CF2514] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#CF2514]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-slate-300/90 bg-white/80 text-[#0F223A] hover:bg-[#CF2514] hover:border-[#CF2514] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#CF2514]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
