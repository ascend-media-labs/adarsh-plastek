import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, Building2, Camera, Compass, Check, Handshake, MapPin, ShieldCheck, Target, UserCheck, Users } from 'lucide-react';
import { ABOUT_TABS } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

const ATTRIBUTE_ITEMS = [
  {
    icon: Award,
    label: 'Established',
    value: '1999',
  },
  {
    icon: ShieldCheck,
    label: 'Core Discipline',
    value: 'Injection Moulding',
  },
  {
    icon: Users,
    label: 'Production Focus',
    value: 'Quality Consistency',
  },
  {
    icon: Handshake,
    label: 'Client Approach',
    value: 'Custom Tooling Fit',
  },
];

const FACILITY_ROWS = [
  { facility: 'Works area', detail: '2,700 sq ft' },
  {
    facility: 'Injection moulding machines',
    detail: '4 (120 T × 2, 86 T × 1, 50 T vertical × 1)',
  },
  { facility: 'Material dryer', detail: '1' },
  { facility: 'Chiller', detail: '1' },
  { facility: 'Scrap grinders', detail: '2' },
  { facility: 'Inspection', detail: 'Gauges, digital vernier' },
  { facility: 'Shifts', detail: '2 a day' },
];

const FACILITY_PHOTOS = [
  {
    label: 'Works exterior',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Adarsh Plastek works exterior and facility bay',
  },
  {
    label: 'Shop floor',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'Injection moulding shop floor at Adarsh Plastek',
  },
  {
    label: 'Moulding in progress',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'Plastic injection moulding production in progress',
  },
  {
    label: 'Inspection',
    image: '/src/assets/images/quality_inspection_lab_1796705663937.jpg',
    alt: 'Component inspection using gauges and digital vernier',
  },
];

const CAPACITY_METRICS = [
  {
    value: 'Up to 60,000',
    description: 'Pieces of output, depending on part weight',
  },
  {
    value: '±0.1 mm',
    description: 'Checked with gauges and a digital vernier',
  },
  {
    value: '≤ 1 week',
    description: 'Typical lead time from order to delivery',
  },
  {
    value: '3,000',
    description: 'Pieces minimum order quantity',
  },
];

const INDUSTRIES_SERVED = [
  'LPG self-closing valve manufacturers',
  'LPG regulator manufacturers',
  'Engineering and industrial component makers (custom moulding and job work)',
];

const TRACK_RECORD_ROWS = [
  { customer: 'Trans Valves India Pvt Ltd', supplied: '2–3 lakh' },
  { customer: 'Kabsons Gas Equipment Pvt Ltd', supplied: '1–2 lakh' },
  { customer: 'Hemair Systems', supplied: '50,000–80,000' },
];

interface AboutSectionProps {
  showExtended?: boolean;
  onMoreAbout?: () => void;
  onBackHome?: () => void;
}

export function AboutSection({
  showExtended = false,
  onMoreAbout,
  onBackHome,
}: AboutSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(ABOUT_TABS[0].id);
  const activeTab = ABOUT_TABS.find((t) => t.id === activeTabId) || ABOUT_TABS[0];

  const handleDiscoverMore = () => {
    if (onMoreAbout) {
      onMoreAbout();
      return;
    }
    const el = document.getElementById('who-we-are');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      className={
        showExtended
          ? 'bg-white border-b border-slate-100'
          : 'py-4 sm:py-5 lg:py-6 bg-white border-b border-slate-100'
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
                  <span className="text-[#FF8A3D] font-semibold">About</span>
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
                About Adarsh Plastek
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                Over 25 years of moulding plastic components in Hyderabad.
              </p>
            </div>

            {/* Right Blueprint Architectural Line-Art Illustration */}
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
        className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 ${
          showExtended ? 'py-5 sm:py-6' : ''
        }`}
      >

        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-4 sm:p-5 lg:p-6">
          {/* Subtle decorative background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          {/* Top-Left Section Header */}
          <div className="relative z-10 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
              <p className="text-xs font-bold tracking-wide uppercase text-[#0F223A]">
                About Us
              </p>
            </div>

            <h2 className="font-display text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight leading-tight text-[#0F223A]">
              A Hyderabad moulding unit{' '}
              <span className="text-[#FF6200]">trusted by LPG equipment makers</span>
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 xl:gap-7 items-stretch">
            {/* Left Zone: Tilted 3-Image Collage with Orange & Navy Accent Curve */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex items-stretch"
            >
              <div className="relative w-full py-1 px-1.5 sm:px-2 flex items-center">
                {/* Curved Orange & Navy Accent Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-1 sm:inset-1.5 rounded-3xl border-2 border-[#FF6200]/75 -rotate-2 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-1 sm:inset-1.5 rounded-3xl border border-[#0F223A]/20 rotate-1 pointer-events-none"
                />

                <div className="relative w-full grid grid-cols-12 gap-2.5 items-center">
                  {/* Main Tilted Facility Image */}
                  <div className="col-span-8">
                    <div className="relative h-[210px] sm:h-[245px] lg:h-[272px] rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_12px_28px_rgba(15,23,42,0.14)] -rotate-1 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/hero_injection_floor_1796705663390.jpg"
                        alt="ADARSH PLASTEK plastic injection moulding manufacturing facility"
                        className="w-full h-full object-cover"
                        fallbackTitle="ADARSH PLASTEK Facility"
                      />
                    </div>
                  </div>

                  {/* Right Stacked Two Tilted Inset Images */}
                  <div className="col-span-4 flex flex-col gap-2.5 -ml-5 sm:-ml-6 z-10">
                    <div className="h-[100px] sm:h-[117px] lg:h-[131px] rounded-xl overflow-hidden border-[3px] border-white shadow-[0_10px_22px_rgba(15,23,42,0.16)] rotate-2 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/hero_automated_production_1796705663823.jpg"
                        alt="Automated injection moulding operations at ADARSH PLASTEK"
                        className="w-full h-full object-cover"
                        fallbackTitle="Automated Production"
                      />
                    </div>
                    <div className="h-[100px] sm:h-[117px] lg:h-[131px] rounded-xl overflow-hidden border-[3px] border-white shadow-[0_10px_22px_rgba(15,23,42,0.16)] -rotate-2 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/products_engineering_parts_1796705669958.jpg"
                        alt="Precision moulded plastic components manufactured by ADARSH PLASTEK"
                        className="w-full h-full object-cover"
                        fallbackTitle="Moulded Components"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Zone: Interactive Tabs, Content & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col justify-between py-1"
            >
              <div>
                {/* Interactive Section Tabs */}
                <div
                  role="tablist"
                  aria-label="Company profile sections"
                  className="inline-flex flex-wrap gap-1 p-1 bg-[#EAF1F9] rounded-full mb-3"
                >
                  {ABOUT_TABS.map((tab) => {
                    const isActive = tab.id === activeTabId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`relative z-10 px-2.5 py-1 text-[11px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6200] ${
                          isActive
                            ? 'text-[#FF6200] font-semibold'
                            : 'text-[#334155] hover:text-[#0F223A]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="about-active-tab"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs"
                          />
                        )}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    role="tabpanel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-1.5 mb-3"
                  >
                    <h3 className="font-display text-xs sm:text-[13px] font-semibold text-[#0F223A]">
                      {activeTab.heading}
                    </h3>
                    {activeTab.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-xs text-[#475569] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleDiscoverMore}
                  className="group inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-full shadow-[0_6px_16px_rgba(255,98,0,0.26)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F223A]"
                >
                  <span>More about us</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>

            {/* Right Zone: Vertical Divider & Stacked Circular Icon-Badge Attributes */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3 lg:border-l lg:border-slate-200/90 lg:pl-6 flex flex-col justify-center"
            >
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 lg:gap-4">
                {ATTRIBUTE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-[0_4px_12px_rgba(15,23,42,0.08)] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#64748B] leading-tight">
                          {item.label}
                        </p>
                        <p className="font-display text-xs sm:text-[13px] font-bold text-[#0F223A] leading-snug mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {showExtended && (
          <>
            {/* Second Card: WHO WE ARE — Exact Same Card Design */}
            <div
              id="who-we-are"
              className="relative mt-5 sm:mt-6 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-4 sm:p-5 lg:p-6"
            >
          {/* Subtle decorative background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          {/* Top-Left Section Header */}
          <div className="relative z-10 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
              <p className="text-xs font-bold tracking-wide uppercase text-[#0F223A]">
                Who We Are
              </p>
            </div>

            <h2 className="font-display text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight leading-tight text-[#0F223A]">
              A proprietor-run moulding{' '}
              <span className="text-[#FF6200]">unit in Quthbullapur</span>
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 xl:gap-7 items-stretch">
            {/* Left Zone: Who We Are Details + Unit Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-1"
            >
              <div className="space-y-3">
                <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                  Adarsh Plastek is a proprietorship firm specialising in plastic injection moulding. From our 2,700 sq ft works in Subhashnagar, Quthbullapur, we produce precision plastic components for LPG self-closing valves and LPG regulators, and take on custom moulding and job work for other manufacturers.
                </p>
                <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                  Peddi Yadagiri founded Adarsh Plastek in 1999. Since then the unit has become a regular supplier to LPG valve and regulator manufacturers in Hyderabad&apos;s industrial areas, Jeedimetla, Gandhinagar and Bollaram, and to customers in Howrah.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 mt-4 border-t border-slate-200/80">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-[0_4px_12px_rgba(15,23,42,0.08)] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B] leading-tight">
                      Works Area
                    </p>
                    <p className="font-display text-xs sm:text-[13px] font-bold text-[#0F223A] leading-snug mt-0.5">
                      2,700 sq ft
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-[0_4px_12px_rgba(15,23,42,0.08)] flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B] leading-tight">
                      Proprietor
                    </p>
                    <p className="font-display text-xs sm:text-[13px] font-bold text-[#0F223A] leading-snug mt-0.5">
                      Peddi Yadagiri
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-[0_4px_12px_rgba(15,23,42,0.08)] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B] leading-tight">
                      Supply Network
                    </p>
                    <p className="font-display text-xs sm:text-[13px] font-bold text-[#0F223A] leading-snug mt-0.5">
                      Hyderabad &amp; Howrah
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Zone: Tilted 3-Image Collage with Orange & Navy Accent Curve */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex items-stretch"
            >
              <div className="relative w-full py-1 px-1.5 sm:px-2 flex items-center">
                {/* Curved Orange & Navy Accent Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-1 sm:inset-1.5 rounded-3xl border-2 border-[#FF6200]/75 -rotate-2 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-1 sm:inset-1.5 rounded-3xl border border-[#0F223A]/20 rotate-1 pointer-events-none"
                />

                <div className="relative w-full grid grid-cols-12 gap-2.5 items-center">
                  {/* Main Tilted Image with Proprietor Caption */}
                  <div className="col-span-8">
                    <div className="relative h-[210px] sm:h-[245px] lg:h-[268px] rounded-2xl overflow-hidden border-[3px] border-white shadow-[0_12px_28px_rgba(15,23,42,0.14)] -rotate-1 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/machinery_moulding_press_1796705663872.jpg"
                        alt="Proprietor Peddi Yadagiri at Adarsh Plastek works in Quthbullapur"
                        className="w-full h-full object-cover"
                        fallbackTitle="Proprietor Peddi Yadagiri"
                      />
                      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/80 text-[10px] sm:text-[11px] font-semibold text-[#0F223A] shadow-xs">
                        Proprietor Peddi Yadagiri
                      </span>
                    </div>
                  </div>

                  {/* Right Stacked Two Tilted Inset Images */}
                  <div className="col-span-4 flex flex-col gap-2.5 -ml-5 sm:-ml-6 z-10">
                    <div className="h-[100px] sm:h-[117px] lg:h-[129px] rounded-xl overflow-hidden border-[3px] border-white shadow-[0_10px_22px_rgba(15,23,42,0.16)] rotate-2 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/hero_mould_tooling_1796705662293.jpg"
                        alt="Precision injection mould tooling at Adarsh Plastek"
                        className="w-full h-full object-cover"
                        fallbackTitle="Precision Tooling"
                      />
                    </div>
                    <div className="h-[100px] sm:h-[117px] lg:h-[129px] rounded-xl overflow-hidden border-[3px] border-white shadow-[0_10px_22px_rgba(15,23,42,0.16)] -rotate-2 bg-slate-100">
                      <ImageWithFallback
                        src="/src/assets/images/quality_inspection_lab_1796705663937.jpg"
                        alt="Quality inspection of moulded plastic components"
                        className="w-full h-full object-cover"
                        fallbackTitle="Quality Inspection"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Third Row: OUR VISION & OUR MISSION — Matching Light & Dark Theme Cards */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Left Card: OUR VISION */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-14 w-52 h-52 rounded-full bg-[#DCE9F8]/55 blur-3xl"
            />
            <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Our Vision
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 text-[#FF6200]" aria-hidden="true" />
              </div>
            </div>
            <p className="relative z-10 font-display text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight text-[#0F223A] leading-snug">
              To be a dependable moulding partner for Hyderabad&apos;s engineering industry, beyond LPG components.
            </p>
          </motion.div>

          {/* Right Card: OUR MISSION */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border border-white/10 shadow-[0_18px_46px_rgba(9,20,34,0.24)] overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-14 w-52 h-52 rounded-full bg-[#FF6200]/16 blur-3xl"
            />
            <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#FF8A3D]">
                  Our Mission
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FF6200]/15 border border-[#FF6200]/35 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-[#FF8A3D]" aria-hidden="true" />
              </div>
            </div>
            <p className="relative z-10 font-display text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight text-white leading-snug">
              To deliver accurate, consistent plastic components on time, at order sizes that work for our customers.
            </p>
          </motion.div>
        </div>

        {/* Fourth Card: INFRASTRUCTURE — Our works and facilities */}
        <div className="relative mt-5 sm:mt-6 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-6 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />

          <div className="relative z-10 mb-5">
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                Infrastructure
              </p>
            </div>
            <h2 className="font-display text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight leading-tight text-[#0F223A]">
              Our works{' '}
              <span className="text-[#FF6200]">and facilities</span>
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Facility Specifications Table */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 overflow-hidden rounded-2xl bg-white/80 border border-slate-200/80"
            >
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#0F223A] bg-[#F5F8FC]">
                    <th className="py-2.5 px-4 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B]">
                      Facility
                    </th>
                    <th className="py-2.5 px-4 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B]">
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {FACILITY_ROWS.map((row) => (
                    <tr
                      key={row.facility}
                      className="hover:bg-[#F8FBFF] transition-colors"
                    >
                      <td className="py-3 px-4 text-xs sm:text-[13px] font-semibold text-[#0F223A] align-top w-[44%]">
                        {row.facility}
                      </td>
                      <td className="py-3 px-4 text-xs sm:text-[13px] text-[#475569] align-top">
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            {/* Right: 2x2 Facility Photo Grid */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 grid grid-cols-2 gap-3.5"
            >
              {FACILITY_PHOTOS.map((photo) => (
                <div
                  key={photo.label}
                  className="group relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-200/80 bg-[#0F223A] shadow-sm"
                >
                  <ImageWithFallback
                    src={photo.image}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackTitle={photo.label}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/70 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                    <Camera className="w-3 h-3 text-[#FF8A3D]" aria-hidden="true" />
                    <span>{photo.label}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Fifth Card: Dark Navy Production Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-5 sm:mt-6 rounded-3xl bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border border-white/10 shadow-[0_18px_46px_rgba(9,20,34,0.24)] overflow-hidden p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#FF6200]/14 blur-3xl"
          />
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPACITY_METRICS.map((metric) => (
              <div key={metric.value} className="flex flex-col">
                <span className="w-full h-[2px] rounded-full bg-gradient-to-r from-[#FF6200] to-[#FF8A3D]/40 mb-4" />
                <p className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white tabular-nums mb-1.5">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sixth Card: INDUSTRIES SERVED & ACHIEVEMENTS */}
        <div className="relative mt-5 sm:mt-6 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-6 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left: INDUSTRIES SERVED — Who we work for */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Industries Served
                </p>
              </div>
              <h2 className="font-display text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight leading-tight text-[#0F223A] mb-4">
                Who we <span className="text-[#FF6200]">work for</span>
              </h2>

              <ul className="space-y-3">
                {INDUSTRIES_SERVED.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#FF6200] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#1E293B] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: ACHIEVEMENTS — Track record */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Achievements
                </p>
              </div>
              <h2 className="font-display text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight leading-tight text-[#0F223A] mb-4">
                Track <span className="text-[#FF6200]">record</span>
              </h2>

              <div className="overflow-hidden rounded-2xl bg-white/85 border border-slate-200/80">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#0F223A] bg-[#F5F8FC]">
                      <th className="py-2.5 px-4 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B]">
                        Customer
                      </th>
                      <th className="py-2.5 px-4 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] text-right">
                        Components Supplied
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {TRACK_RECORD_ROWS.map((row) => (
                      <tr
                        key={row.customer}
                        className="hover:bg-[#F8FBFF] transition-colors"
                      >
                        <td className="py-3 px-4 text-xs sm:text-[13px] font-semibold text-[#0F223A]">
                          {row.customer}
                        </td>
                        <td className="py-3 px-4 text-xs sm:text-[13px] font-medium text-[#475569] text-right tabular-nums">
                          {row.supplied}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
          </>
        )}
      </div>
    </section>
  );
}
