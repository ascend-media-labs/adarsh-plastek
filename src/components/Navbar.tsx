import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AdarshPlastekLogo } from './AdarshPlastekLogo';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'machinery', label: 'Machinery' },
  { id: 'products', label: 'Products' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onSelectProductCategory?: (categoryId: string) => void;
}

export function Navbar({
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScrollMetrics = () => {
      setScrolled(window.scrollY > 12);
    };
    updateScrollMetrics();
    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollMetrics);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full px-3 sm:px-6 lg:px-8 pt-3 pb-2 pointer-events-none"
    >
      <div
        className={`pointer-events-auto relative w-full rounded-2xl bg-[#F7F9FC]/95 backdrop-blur-md border transition-shadow duration-200 ${
          scrolled
            ? 'border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.10)]'
            : 'border-slate-200/70 shadow-[0_4px_20px_rgba(15,23,42,0.06)]'
        }`}
      >
        {/* Right-side curved peach accent background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
        >
          <svg
            viewBox="0 0 320 72"
            preserveAspectRatio="none"
            className="hidden sm:block absolute right-0 top-0 h-full w-[240px] lg:w-[275px]"
          >
            <path
              d="M52 72 C 90 72, 92 0, 146 0 L 320 0 L 320 72 Z"
              fill="#FDE7D4"
            />
          </svg>
        </div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-7 h-16 lg:h-[68px] flex items-center justify-between gap-4">
          {/* Zone 1: Original Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6200] rounded-sm shrink-0"
            aria-label="ADARSH PLASTEK Home"
          >
            <AdarshPlastekLogo variant="navbar" />
          </a>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1.5 xl:gap-3"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative z-10 inline-flex items-center justify-center rounded-full text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6200] ${
                    isActive
                      ? 'text-[#FF6200] font-semibold px-5 py-2'
                      : 'text-[#142331] hover:text-[#FF6200] font-medium px-3.5 py-2'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-full shadow-[0_4px_14px_rgba(255,98,0,0.25)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142331]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#142331] hover:bg-white/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6200]"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Responsive Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-white rounded-b-2xl border-t border-slate-200 px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto"
            >
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'machinery', label: 'Machinery' },
                { id: 'products', label: 'Products' },
                { id: 'capabilities', label: 'Capabilities' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'why-choose', label: 'Why Adarsh Plastek' },
                { id: 'contact', label: 'Contact Us' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                    activeSection === item.id
                      ? 'bg-orange-50 text-[#FF6200]'
                      : 'text-[#142331] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-base font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
