import { motion } from 'motion/react';
import { ArrowLeft, Camera, Check } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface CapabilitiesSectionProps {
  showExtended?: boolean;
  onBackHome?: () => void;
}

const AT_A_GLANCE_METRICS = [
  { value: '50–120 T', description: 'Clamping force' },
  { value: '20–150 g', description: 'Part weight' },
  { value: '±0.1 mm', description: 'Accuracy' },
  { value: '≤ 1 week', description: 'Lead time' },
  {
    value: '2',
    description: 'Moulding types: single-component and insert',
  },
  { value: '5', description: 'Materials: POM, Nylon, ABS, PP, HDPE' },
  {
    value: '60,000',
    description: 'Pieces maximum output, by part weight',
  },
  { value: '3,000', description: 'Pieces minimum order' },
];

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

      <div
        className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 space-y-6 ${
          showExtended ? 'py-5 sm:py-6' : ''
        }`}
      >

        {/* THE PROCESS — How injection moulding works */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Process Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  The Process
                </p>
              </div>

              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F223A] leading-tight mb-4">
                How injection{' '}
                <span className="text-[#FF6200]">moulding works</span>
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed max-w-xl">
                <p>
                  Plastic granules are melted and injected under pressure into a precision steel mould. The part cools, sets to the mould&apos;s exact shape, and is ejected, ready for the next cycle.
                </p>
                <p>
                  It is the most consistent way to make identical plastic parts in volume.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Process Image with Caption Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="group relative h-60 sm:h-72 lg:h-80 rounded-2xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-[0_12px_32px_rgba(15,23,42,0.12)]">
                <ImageWithFallback
                  src="/src/assets/images/hero_automated_production_1796705663823.jpg"
                  alt="Part ejecting from the precision steel injection mould"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackTitle="Part ejecting from the mould"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/75 via-transparent to-transparent"
                />
                <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                  <Camera className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
                  <span>Part ejecting from the mould</span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* AT A GLANCE — What we can do */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border border-white/10 shadow-[0_18px_46px_rgba(9,20,34,0.24)] overflow-hidden p-6 sm:p-8 lg:p-10"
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
              <div key={`${metric.value}-${metric.description}`} className="flex flex-col">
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

        {/* PRODUCTION WORKFLOW, MATERIAL PROCESSING & QUALITY INSPECTION */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* Left Column: PRODUCTION WORKFLOW — 01 to 07 */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Production Workflow
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F223A] leading-tight mb-5">
                From your drawing{' '}
                <span className="text-[#FF6200]">to your door</span>
              </h2>

              <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
                {WORKFLOW_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="py-3.5 flex items-start gap-3.5"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#0F223A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#0F223A] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-0.5">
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
              className="lg:col-span-6 space-y-4"
            >
              {/* Card A: MATERIAL PROCESSING */}
              <div className="bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-1 rounded-full bg-[#FF6200]" />
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                    Material Processing
                  </p>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F223A] mb-2">
                  Dried, controlled, consistent
                </h3>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  Engineering plastics like Nylon and POM absorb moisture, which causes defects if moulded wet. We dry material before moulding and control mould temperature with a chiller, so dimensions stay consistent through the run.
                </p>
              </div>

              {/* Card B: QUALITY INSPECTION */}
              <div className="bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-1 rounded-full bg-[#FF6200]" />
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                    Quality Inspection
                  </p>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F223A] mb-3.5">
                  Three checks on every run
                </h3>
                <ul className="space-y-2.5">
                  {QUALITY_CHECKS.map((check) => (
                    <li key={check} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#FF6200] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="text-xs sm:text-[13px] font-medium text-[#1E293B] leading-relaxed">
                        {check}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card C: Inspection Photo */}
              <div className="group relative h-52 sm:h-60 rounded-2xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-[0_10px_28px_rgba(15,23,42,0.10)]">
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
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                  <Camera className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
                  <span>Inspection with a digital vernier</span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
