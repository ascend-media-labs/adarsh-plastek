/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { AboutSection } from './components/AboutSection';
import { MouldingOverviewSection } from './components/MouldingOverviewSection';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { MachinerySection } from './components/MachinerySection';
import { ProductsSection } from './components/ProductsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

type PageView =
  | 'home'
  | 'about'
  | 'machinery'
  | 'products'
  | 'capabilities'
  | 'why-choose'
  | 'gallery'
  | 'contact';

const SECTION_IDS = [
  'hero',
  'about',
  'machinery',
  'why-choose',
  'clients',
  'capabilities',
  'gallery',
  'contact',
];

const INDIVIDUAL_VIEWS: ReadonlySet<string> = new Set<PageView>([
  'about',
  'machinery',
  'products',
  'capabilities',
  'why-choose',
  'gallery',
  'contact',
]);

export default function App() {
  const [pageView, setPageView] = useState<PageView>('home');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [quoteRequirement, setQuoteRequirement] = useState<string>('');

  const scrollPageToTop = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'hero') {
        setPageView('home');
        setActiveSection('hero');
        scrollPageToTop();
        return;
      }

      if (INDIVIDUAL_VIEWS.has(sectionId)) {
        setPageView(sectionId as PageView);
        setActiveSection(sectionId);
        scrollPageToTop();
        return;
      }

      setPageView('home');
      setActiveSection(sectionId);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    },
    [scrollPageToTop]
  );

  useEffect(() => {
    scrollPageToTop();
  }, [pageView, scrollPageToTop]);

  const handleRequestQuote = useCallback(
    (subject: string) => {
      setQuoteRequirement(subject);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  useEffect(() => {
    if (pageView !== 'home') {
      setActiveSection(pageView);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pageView]);

  const renderIndividualView = () => {
    if (pageView === 'products') {
      return (
        <ProductsSection
          externalSelectedId={selectedProductId}
          onClearExternalSelected={() => setSelectedProductId(null)}
          onRequestQuote={handleRequestQuote}
          onBackHome={() => navigateToSection('hero')}
        />
      );
    }

    if (pageView === 'about') {
      return (
        <AboutSection
          showExtended
          onBackHome={() => navigateToSection('hero')}
        />
      );
    }

    if (pageView === 'machinery') {
      return (
        <MachinerySection
          showExtended
          onBackHome={() => navigateToSection('hero')}
          onRequestQuote={handleRequestQuote}
        />
      );
    }

    if (pageView === 'capabilities') {
      return (
        <CapabilitiesSection
          showExtended
          onBackHome={() => navigateToSection('hero')}
        />
      );
    }

    if (pageView === 'gallery') {
      return (
        <GallerySection
          showExtended
          onBackHome={() => navigateToSection('hero')}
        />
      );
    }

    if (pageView === 'contact') {
      return (
        <ContactQuoteSection
          showExtended
          onBackHome={() => navigateToSection('hero')}
          prefilledRequirement={quoteRequirement}
        />
      );
    }

    return (
      <>
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-3">
          <button
            type="button"
            onClick={() => navigateToSection('hero')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#142331] bg-slate-100 hover:bg-[#142331] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6200]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </button>
        </div>

        {pageView === 'why-choose' && <WhyChooseSection />}
      </>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#142331] overflow-x-clip">
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateToSection}
          onSelectProductCategory={(catId) => {
            setSelectedProductId(catId);
            navigateToSection('products');
          }}
        />

        <main className="flex-1 flex flex-col gap-0">
          <AnimatePresence mode="wait" onExitComplete={scrollPageToTop}>
            <motion.div
              key={pageView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col gap-0"
            >
              {pageView === 'home' ? (
                <>
                  <HeroCarousel onNavigate={navigateToSection} />
                  <AboutSection onMoreAbout={() => navigateToSection('about')} />
                  <MouldingOverviewSection />
                  <FeaturedProductsSection
                    onViewAll={() => navigateToSection('products')}
                    onEnquire={handleRequestQuote}
                  />
                  <MachinerySection onRequestQuote={handleRequestQuote} />
                  <WhyChooseSection />
                  <ClientsSection />
                  <CapabilitiesSection />
                  <GallerySection />
                  <ContactQuoteSection prefilledRequirement={quoteRequirement} />
                </>
              ) : (
                renderIndividualView()
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigateToSection}
          onSelectProductCategory={(catId) => {
            setSelectedProductId(catId);
            navigateToSection('products');
          }}
        />

        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
