import React, { useRef } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(Flip);

interface FlipRevealItemProps extends React.HTMLAttributes<HTMLDivElement> {
  flipKey: string;
}

export function FlipRevealItem({
  flipKey,
  className = '',
  children,
  ...props
}: FlipRevealItemProps) {
  return (
    <div data-flip={flipKey} className={className} {...props}>
      {children}
    </div>
  );
}

interface FlipRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  keys: string[];
  showClass?: string;
  hideClass?: string;
}

export function FlipReveal({
  keys,
  showClass = 'block',
  hideClass = 'hidden',
  className = '',
  children,
  ...props
}: FlipRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const isMatch = (key: string | null) =>
    keys.includes('all') || keys.includes('All') || (key !== null && keys.includes(key));

  useGSAP(
    () => {
      const container = wrapperRef.current;
      if (!container) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-flip]', container);
      if (items.length === 0) return;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        items.forEach((item) => {
          const match = isMatch(item.getAttribute('data-flip'));
          item.classList.toggle(showClass, match);
          item.classList.toggle(hideClass, !match);
        });
        return;
      }

      const state = Flip.getState(items);

      items.forEach((item) => {
        const match = isMatch(item.getAttribute('data-flip'));
        item.classList.toggle(showClass, match);
        item.classList.toggle(hideClass, !match);
      });

      Flip.from(state, {
        duration: 0.65,
        scale: true,
        absolute: true,
        stagger: 0.04,
        ease: 'power3.inOut',
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.86 },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            scale: 0.86,
            duration: 0.35,
            ease: 'power2.in',
          }),
      });
    },
    { scope: wrapperRef, dependencies: [keys] }
  );

  return (
    <div ref={wrapperRef} className={className} {...props}>
      {children}
    </div>
  );
}

