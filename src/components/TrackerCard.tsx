import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

interface TrackerCardProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

/**
 * Interactive cursor-tracking 3D tilt and spotlight card wrapper.
 */
export function TrackerCard({
  children,
  index = 0,
  className = '',
}: TrackerCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);

  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(207, 37, 20, 0.95), rgba(255, 160, 92, 0.45) 45%, transparent 75%)`;
  const innerSpotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(207, 37, 20, 0.18), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const maxTilt = 5;

    rotateYRaw.set(((x - centerX) / centerX) * maxTilt);
    rotateXRaw.set(-((y - centerY) / centerY) * maxTilt);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.38,
          delay: Math.min(index * 0.06, 0.2),
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`group relative h-full rounded-2xl p-[1.5px] bg-gradient-to-b from-white/20 via-white/10 to-[#CF2514]/25 transition-shadow duration-300 ${className}`}
      >
        {/* Outer Blurred Hover Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[#CF2514] via-[#FF9B57] to-[#CF2514] opacity-0 group-hover:opacity-55 blur-md transition-opacity duration-300"
        />

        {/* Cursor-Tracking Border Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: borderSpotlight }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        />

        {/* Inner Dark Glass Card Surface */}
        <div className="relative h-full rounded-[15px] bg-gradient-to-b from-[#13253B] to-[#0B1726] flex flex-col justify-between overflow-hidden">
          {/* Cursor-Tracking Inner Surface Spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: innerSpotlight }}
            className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          />
          {children}
        </div>
      </motion.article>
    </div>
  );
}
