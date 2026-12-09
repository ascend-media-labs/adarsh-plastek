import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowLeft, Camera, Check, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface CapabilitiesSectionProps {
  showExtended?: boolean;
  onBackHome?: () => void;
}

type MetricConfig =
  | {
      kind: 'range';
      targetA: number;
      targetB: number;
      suffix: string;
      display: string;
      description: string;
    }
  | {
      kind: 'single';
      target: number;
      decimals?: number;
      prefix?: string;
      suffix?: string;
      formatComma?: boolean;
      display: string;
      description: string;
    };

const AT_A_GLANCE_METRICS: MetricConfig[] = [
  {
    kind: 'range',
    targetA: 50,
    targetB: 120,
    suffix: ' T',
    display: '50–120 T',
    description: 'Clamping force',
  },
  {
    kind: 'range',
    targetA: 20,
    targetB: 150,
    suffix: ' g',
    display: '20–150 g',
    description: 'Part weight',
  },
  {
    kind: 'single',
    target: 0.1,
    decimals: 1,
    prefix: '±',
    suffix: ' mm',
    display: '±0.1 mm',
    description: 'Accuracy',
  },
  {
    kind: 'single',
    target: 1,
    prefix: '≤ ',
    suffix: ' week',
    display: '≤ 1 week',
    description: 'Lead time',
  },
  {
    kind: 'single',
    target: 2,
    display: '2',
    description: 'Moulding types: single-component and insert',
  },
  {
    kind: 'single',
    target: 5,
    display: '5',
    description: 'Materials: POM, Nylon, ABS, PP, HDPE',
  },
  {
    kind: 'single',
    target: 60000,
    formatComma: true,
    display: '60,000',
    description: 'Pieces maximum output, by part weight',
  },
  {
    kind: 'single',
    target: 3000,
    formatComma: true,
    display: '3,000',
    description: 'Pieces minimum order',
  },
];

function AnimatedMetricValue({ metric }: { metric: MetricConfig }) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1300;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(eased);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView]);

  let text = metric.display;
  if (metric.kind === 'range') {
    const a = Math.round(metric.targetA * progress);
    const b = Math.round(metric.targetB * progress);
    text = `${a}–${b}${metric.suffix}`;
  } else {
    const val = metric.target * progress;
    const formatted =
      metric.decimals && metric.decimals > 0
        ? val.toFixed(metric.decimals)
        : metric.formatComma
          ? Math.round(val).toLocaleString('en-US')
          : String(Math.round(val));
    text = `${metric.prefix ?? ''}${formatted}${metric.suffix ?? ''}`;
  }

  return (
    <p
      ref={ref}
      className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white tabular-nums mb-1.5"
    >
      {text}
    </p>
  );
}

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Enquiry',
    description: 'You share a drawing or sample, the material and the quantity.',
  },
  {
    number: '02',
    title: 'Quote',
    description: 'We confirm price, material and delivery date.',
  },
  {
    number: '03',
    title: 'Mould',
    description:
      'Your mould is set on the machine, or a new one is made by our toolmaking partner.',
  },
  {
    number: '04',
    title: 'Material preparation',
    description: 'Granules are dried and loaded.',
  },
  {
    number: '05',
    title: 'Moulding',
    description: 'Parts are produced on the machine suited to their size.',
  },
  {
    number: '06',
    title: 'Inspection',
    description: 'Dimensions checked with gauges and a digital vernier.',
  },
  {
    number: '07',
    title: 'Packing & dispatch',
    description: 'Counted, packed and sent to you.',
  },
];

const QUALITY_CHECKS = [
  'First parts checked against the drawing before production continues',
  'In-process checks during each shift',
  'Final dimensional check before packing',
];

export function CapabilitiesSection({
  showExtended = false,
  onBackHome,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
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
                  <span className="text-[#FF8A3D] font-semibold">
                    Capabilities
                  </span>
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
                Our Capabilities
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                From drawing to dispatch, within a week.
              </p>
            </div>

            {/* Right Injection Moulding Machine Blueprint Line-Art SVG */}
            <div className="hidden md:block shrink-0" aria-hidden="true">
              <svg
                width="320"
                height="118"
                viewBox="0 0 320 118"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-90"
              >
                <rect x="234" y="12" width="32" height="24" rx="2" stroke="#475569" strokeWidth="1.2" />
                <rect x="44" y="28" width="90" height="18" rx="2" stroke="#475569" strokeWidth="1.2" />
                <rect x="152" y="34" width="54" height="12" rx="1.5" stroke="#475569" strokeWidth="1.2" />
                <line x1="250" y1="36" x2="250" y2="48" stroke="#475569" strokeWidth="1.2" />
                <line x1="206" y1="40" x2="292" y2="40" stroke="#475569" strokeWidth="1.2" />
                <rect x="22" y="48" width="280" height="44" rx="4" stroke="#475569" strokeWidth="1.2" />
                <circle cx="78" cy="70" r="8" stroke="#FF6200" strokeWidth="1.6" fill="#FF6200" fillOpacity="0.1" />
                <rect x="114" y="60" width="98" height="20" rx="2" stroke="#475569" strokeWidth="1.2" />
                <line x1="36" y1="92" x2="36" y2="108" stroke="#475569" strokeWidth="1.2" />
                <line x1="286" y1="92" x2="286" y2="108" stroke="#475569" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </motion.div>
      )}

      {/* THE PROCESS — How injection moulding works (Warm Cream/Peach Full-Width Band) */}
      <div className="relative w-full bg-gradient-to-r from-[#FFF5ED] via-[#FFF9F4] to-[#FDEADB] border-b border-[#F3D8C3]/80 overflow-hidden">
        {/* Bottom-left soft organic peach wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 bottom-0 w-72 sm:w-96 h-40 sm:h-52 opacity-70"
        >
          <path
            d="M 0 110 C 90 120, 140 210, 290 260 L 0 260 Z"
            fill="#F6D5B8"
            fillOpacity="0.45"
          />
          <path
            d="M 0 165 C 70 175, 110 225, 200 260 L 0 260 Z"
            fill="#EFC29E"
            fillOpacity="0.35"
          />
        </svg>

        {/* Right-side curved product photo */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[23%] xl:w-[24%] overflow-hidden"
        >
          <ImageWithFallback
            src="/src/assets/images/product_lpg_valve_parts_1796707096632.jpg"
            alt="Precision moulded orange and black polymer components"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Moulded Components"
          />
          {/* Smooth curved cream-to-transparent edge */}
          <svg
            viewBox="0 0 120 400"
            preserveAspectRatio="none"
            className="absolute inset-y-0 -left-1 h-full w-24"
          >
            <path
              d="M 0 0 L 95 0 C 52 135, 36 270, 0 400 Z"
              fill="#FDEADB"
            />
            <path
              d="M 95 0 C 52 135, 36 270, 0 400"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeOpacity="0.7"
            />
          </svg>
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10 lg:pr-[24%] xl:pr-[25%]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Column: Eyebrow, Heading & Description */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-3 mb-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D9570B]">
                  The Process
                </p>
                <span className="w-10 h-[1.5px] bg-[#FF6200]/70 rounded-full" />
              </div>

              <h2 className="font-display text-2xl sm:text-[30px] font-bold tracking-tight text-[#0F223A] leading-[1.12] mb-3.5">
                How injection{' '}
                <span className="text-[#FF6200]">moulding works</span>
              </h2>

              <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                Plastic granules are melted and injected under pressure into a precision steel mould. The part cools, sets to the mould&apos;s exact shape, and is ejected, ready for the next cycle.
              </p>
            </motion.div>

            {/* Right Area: 4-Step 3D Pedestal Cards + Summary Pill */}
            <div className="lg:col-span-8 flex flex-col items-center">
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 pt-8 relative">
                {[
                  {
                    step: '1',
                    title: 'Melt',
                    description: 'Plastic granules are heated',
                    image: '/src/assets/images/process_step1_melt.png',
                    alt: 'Clear glass beaker filled with white plastic granules',
                    delay: 0.04,
                  },
                  {
                    step: '2',
                    title: 'Inject',
                    description: 'Melt is pushed into the mould',
                    image: '/src/assets/images/process_step2_inject.png',
                    alt: 'Metallic nozzle injecting molten orange plastic into steel mould',
                    delay: 0.1,
                  },
                  {
                    step: '3',
                    title: 'Cool',
                    description: 'Cools and solidifies',
                    image: '/src/assets/images/process_step3_cool.png',
                    alt: 'Steel mould cooling with ice-blue glow and snowflake',
                    delay: 0.16,
                  },
                  {
                    step: '4',
                    title: 'Eject',
                    description: 'Finished part is released',
                    image: '/src/assets/images/process_step4_eject.png',
                    alt: 'Finished glossy orange moulded plastic part',
                    delay: 0.22,
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: -18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{
                      duration: 0.24,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex flex-col items-center"
                  >
                    {/* 3D Raised Pedestal Block */}
                    <div className="group relative w-full rounded-[22px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF8F1] to-[#FFF1E4] border border-white/90 shadow-[0_18px_36px_-10px_rgba(166,85,30,0.18),0_4px_10px_rgba(166,85,30,0.06)] text-center flex flex-col items-center h-full transition-transform duration-300 hover:-translate-y-1">
                      {/* 3D Top Bevel Platform */}
                      <div className="relative w-full h-11 rounded-t-[22px] bg-gradient-to-b from-[#FFFDFB] via-[#FCEEE0] to-[#F6DEC7] border-b border-[#EED0B5]/80 flex items-end justify-center">
                        {/* Subtle curved peach lip dip in center */}
                        <div
                          aria-hidden="true"
                          className="w-16 h-2.5 rounded-t-full bg-[#F2D2B4]/75 translate-y-1"
                        />
                        {/* 3D Object dropping down onto the pedestal one by one */}
                        <div className="absolute -top-11 left-1/2 -translate-x-1/2 w-24 h-24 flex items-center justify-center pointer-events-none">
                          <motion.img
                            src={item.image}
                            alt={item.alt}
                            initial={{ opacity: 0, y: -52, scale: 0.86 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: false, amount: 0.25 }}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 22,
                              mass: 0.65,
                              delay: 0.06 + idx * 0.11,
                            }}
                            className="w-22 h-22 object-contain drop-shadow-[0_8px_12px_rgba(120,60,20,0.18)] transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      {/* Front Face Content */}
                      <div className="relative z-10 px-3.5 pt-2 pb-5 flex flex-col items-center flex-1">
                        <span className="-mt-4 w-6 h-6 rounded-full bg-[#FF6200] text-white text-xs font-bold flex items-center justify-center shadow-[0_3px_8px_rgba(255,98,0,0.35)] ring-2 ring-[#FFF8F1] mb-2">
                          {item.step}
                        </span>
                        <h3 className="font-display text-sm font-bold text-[#0F223A]">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-[#475569] mt-1 leading-snug !text-center">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {idx < 3 && (
                      <ChevronRight
                        className="hidden xl:block absolute -right-4.5 top-[58%] -translate-y-1/2 w-4 h-4 text-[#FF6200] z-10"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Bottom Summary Pill */}
              <div className="mt-5 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/85 border border-[#F3C5A2] shadow-xs">
                <span className="w-5 h-5 rounded-full bg-[#FF6200] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#0F223A]">
                  A consistent, high-precision process for identical plastic parts at scale.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AT A GLANCE — What we can do (Full-Width Dark Band) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border-b border-white/10 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-[#FF6200]/14 blur-3xl"
        />

        <div className="relative z-10 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#FF8A3D]">
              At a Glance
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white">
            What we can do
          </h2>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
          {AT_A_GLANCE_METRICS.map((metric) => (
            <div key={`${metric.display}-${metric.description}`} className="flex flex-col">
              <span className="w-full h-[2px] rounded-full bg-gradient-to-r from-[#FF6200] to-[#FF8A3D]/40 mb-4" />
              <AnimatedMetricValue metric={metric} />
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* PRODUCTION WORKFLOW, MATERIAL PROCESSING & QUALITY INSPECTION (Full-Width Band) */}
      <div className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#DCE9F8]/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left Column: PRODUCTION WORKFLOW — 01 to 07 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Production Workflow
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0F223A] leading-tight mb-3">
                From your drawing{' '}
                <span className="text-[#FF6200]">to your door</span>
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 flex-1 flex flex-col justify-between">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-2 flex items-start gap-3"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#0F223A] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[13.5px] font-bold text-[#0F223A] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-snug mt-0.5">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Material Processing + Quality Inspection + Photo */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col gap-3"
          >
            {/* Card A: MATERIAL PROCESSING */}
            <div className="bg-white rounded-2xl border border-slate-200/85 p-4 shadow-xs">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-5 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Material Processing
                </p>
              </div>
              <h3 className="font-display text-base sm:text-[17px] font-bold text-[#0F223A] mb-1">
                Dried, controlled, consistent
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Engineering plastics like Nylon and POM absorb moisture, which causes defects if moulded wet. We dry material before moulding and control mould temperature with a chiller, so dimensions stay consistent through the run.
              </p>
            </div>

            {/* Card B: QUALITY INSPECTION */}
            <div className="bg-white rounded-2xl border border-slate-200/85 p-4 shadow-xs">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-5 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Quality Inspection
                </p>
              </div>
              <h3 className="font-display text-base sm:text-[17px] font-bold text-[#0F223A] mb-2">
                Three checks on every run
              </h3>
              <ul className="space-y-1.5">
                {QUALITY_CHECKS.map((check) => (
                  <li key={check} className="flex items-start gap-2.5">
                    <span className="w-4.5 h-4.5 rounded-full bg-[#FF6200] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#1E293B] leading-snug">
                      {check}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card C: Inspection Photo */}
            <div className="group relative flex-1 min-h-[150px] lg:max-h-[185px] rounded-2xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-[0_10px_28px_rgba(15,23,42,0.10)]">
              <ImageWithFallback
                src="/src/assets/images/quality_inspection_lab_1796705663937.jpg"
                alt="Dimensional inspection with gauges and a digital vernier"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                fallbackTitle="Inspection with a digital vernier"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/75 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                <Camera className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
                <span>Inspection with a digital vernier</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
