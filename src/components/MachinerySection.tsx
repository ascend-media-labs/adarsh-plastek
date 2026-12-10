import { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, X } from 'lucide-react';
import { MACHINERY_LIST, MachineryItem } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

interface MachinerySectionProps {
  onRequestQuote?: (subject: string) => void;
  showExtended?: boolean;
  onBackHome?: () => void;
}

const MACHINE_OVERVIEW_CARDS = [
  {
    id: 'imm-120t',
    name: 'IMM 120 T',
    qty: 'Qty 2',
    badge: 'IMM 120 T machine',
    type: 'Horizontal',
    clampingForce: '120 tonnes',
    bestFor: 'Larger parts, high volume',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'IMM 120 T horizontal injection moulding machine',
  },
  {
    id: 'imm-86t',
    name: 'IMM 86 T',
    qty: 'Qty 1',
    badge: 'IMM 86 T machine',
    type: 'Horizontal',
    clampingForce: '86 tonnes',
    bestFor: 'Medium parts, regular runs',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'IMM 86 T horizontal injection moulding machine',
  },
  {
    id: 'imm-50t',
    name: 'IMM 50 T',
    qty: 'Qty 1',
    badge: 'IMM 50 T machine',
    type: 'Vertical',
    clampingForce: '50 tonnes',
    bestFor: 'Insert moulding',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: 'IMM 50 T vertical insert moulding machine',
  },
];

const MACHINE_CAPABILITY_ROWS = [
  { label: 'Part weight', value: '20 g to 150 g' },
  { label: 'Moulding types', value: 'Single-component, insert moulding' },
  { label: 'Materials', value: 'POM, Nylon, ABS, PP, HDPE' },
  { label: 'Accuracy', value: '±0.1 mm' },
  { label: 'Output', value: '1,000 to 60,000 pieces, by part weight' },
];

const SUPPORTING_EQUIPMENT = [
  {
    badge: '×1',
    title: 'Material dryer',
    description:
      'Removes moisture from granules before moulding, essential for Nylon and POM.',
  },
  {
    badge: '×1',
    title: 'Chiller',
    description:
      'Controls mould temperature for consistent cycles and dimensions.',
  },
  {
    badge: '×2',
    title: 'Scrap grinders',
    description:
      'Regrind runners and rejects for reuse where the customer allows.',
  },
  {
    badge: 'QC',
    title: 'Gauges & digital vernier',
    description: 'Dimensional inspection of every batch.',
  },
];

const SHOP_FLOOR_GALLERY = [
  {
    label: '120 T machine #1',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: '120 T injection moulding machine #1',
  },
  {
    label: '120 T machine #2',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: '120 T injection moulding machine #2',
  },
  {
    label: '86 T machine',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: '86 T horizontal injection moulding machine',
  },
  {
    label: '50 T vertical machine',
    image: '/src/assets/images/hero_mould_tooling_1796705662293.jpg',
    alt: '50 T vertical insert moulding machine',
  },
  {
    label: 'Dryer',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: 'Material hopper dryer unit',
  },
  {
    label: 'Chiller',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: 'Mould temperature chiller unit',
  },
  {
    label: 'Scrap grinder',
    image: '/src/assets/images/products_engineering_parts_1796705669958.jpg',
    alt: 'Polymer scrap grinder equipment',
  },
  {
    label: 'Nameplate detail',
    image: '/src/assets/images/quality_inspection_lab_1796705663937.jpg',
    alt: 'Machine specification nameplate and inspection tools',
  },
];

interface MachineFleetRow {
  id: string;
  tonnage: string;
  type: string;
  qty: string;
  caption: string;
  image: string;
  alt: string;
}

const MACHINE_FLEET_ROWS: MachineFleetRow[] = [
  {
    id: 'fleet-120t',
    tonnage: '120 T',
    type: 'Horizontal',
    qty: '2',
    caption: '120 T horizontal injection moulding machine',
    image: '/src/assets/images/machinery_moulding_press_1796705663872.jpg',
    alt: '120 T horizontal plastic injection moulding machine in clean production bay',
  },
  {
    id: 'fleet-86t',
    tonnage: '86 T',
    type: 'Horizontal',
    qty: '1',
    caption: '86 T horizontal injection moulding machine',
    image: '/src/assets/images/hero_injection_floor_1796705663390.jpg',
    alt: '86 T horizontal injection moulding production bay',
  },
  {
    id: 'fleet-50t',
    tonnage: '50 T',
    type: 'Vertical (insert moulding)',
    qty: '1',
    caption: '50 T vertical insert moulding press cell',
    image: '/src/assets/images/hero_automated_production_1796705663823.jpg',
    alt: '50 T insert moulding press with automated component handling',
  },
];

const HALFTONE_COLS = 40;
const HALFTONE_ROWS = 25;
const HALFTONE_CELL_W = 160 / HALFTONE_COLS;
const HALFTONE_CELL_H = 100 / HALFTONE_ROWS;
const HALFTONE_DOTS = Array.from({ length: HALFTONE_COLS * HALFTONE_ROWS }, (_, idx) => {
  const col = idx % HALFTONE_COLS;
  const row = Math.floor(idx / HALFTONE_COLS);
  const cx = col * HALFTONE_CELL_W + HALFTONE_CELL_W / 2;
  const cy = row * HALFTONE_CELL_H + HALFTONE_CELL_H / 2;
  const distNorm = Math.hypot(cx - 80, cy - 50) / 94.34;
  return { id: idx, cx, cy, delay: Number((distNorm * 0.30).toFixed(3)) };
});

export function MachinerySection({
  onRequestQuote,
  showExtended = false,
  onBackHome,
}: MachinerySectionProps) {
  const [fleetState, setFleetState] = useState({
    activeIndex: 0,
    prevIndex: 0,
    tick: 0,
  });
  const [fleetModalOpen, setFleetModalOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<MachineryItem | null>(null);
  const [returnToFleet, setReturnToFleet] = useState(false);
  const halftoneMaskBaseId = useId().replace(/:/g, '');

  useEffect(() => {
    if (fleetModalOpen || selectedMachine) return;
    const timer = window.setInterval(() => {
      setFleetState((prev) => ({
        activeIndex: (prev.activeIndex + 1) % MACHINE_FLEET_ROWS.length,
        prevIndex: prev.activeIndex,
        tick: prev.tick + 1,
      }));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [fleetModalOpen, selectedMachine]);

  const handleCloseMachineSpecs = () => {
    setSelectedMachine(null);
    if (returnToFleet) {
      setFleetModalOpen(true);
      setReturnToFleet(false);
    }
  };

  const activeFleetIndex = fleetState.activeIndex;
  const transitionTick = fleetState.tick;
  const activeFleet = MACHINE_FLEET_ROWS[fleetState.activeIndex] || MACHINE_FLEET_ROWS[0];
  const prevFleet = MACHINE_FLEET_ROWS[fleetState.prevIndex] || activeFleet;

  const handleSelectFleet = (index: number) => {
    setFleetState((prev) => {
      if (index === prev.activeIndex) return prev;
      return {
        activeIndex: index,
        prevIndex: prev.activeIndex,
        tick: prev.tick + 1,
      };
    });
  };

  return (
    <section
      id="machinery"
      className={
        showExtended
          ? 'bg-white'
          : 'py-4 sm:py-5 bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 text-[#0F223A]'
      }
    >
      {showExtended && (
        <>
          {/* Full-Width Dark-Navy Premium Machinery Page Banner */}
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
              className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#CF2514]/14 blur-[90px]"
            />

            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10 lg:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <nav aria-label="Breadcrumb" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#CF2514] rounded-xs"
                    >
                      Home
                    </button>
                    <span aria-hidden="true">/</span>
                    <span className="text-[#E64838] font-semibold">Machinery</span>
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
                  Our Machinery
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                  Four injection moulding machines from 50 T to 120 T, running two shifts a day.
                </p>
              </div>

              {/* Right-Side Faded Realistic Machinery Press Photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-[45%] max-w-[560px] overflow-hidden"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.92) 100%)',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.92) 100%)',
                }}
              >
                <img
                  src="/src/assets/images/machinery_moulding_press_1796705663872.jpg"
                  alt=""
                  className="w-full h-full object-cover object-center opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091422]/80 via-transparent to-[#0D1B2E]/55" />
              </div>
            </div>
          </motion.div>

          {/* Machine-wise Overview (Full-Width Band) */}
          <div className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
            />

            <div className="relative z-10 mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                  Injection Moulding Machines
                </p>
              </div>
              <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A]">
                Machine-wise <span className="text-[#CF2514]">overview</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
                Horizontal machines handle volume production; the vertical machine handles insert moulding.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {MACHINE_OVERVIEW_CARDS.map((card, index) => (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.06, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group bg-white rounded-2xl border border-slate-200/85 overflow-hidden shadow-[0_8px_26px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)] hover:border-[#CF2514]/50 transition-all duration-200"
                >
                  <div className="relative h-44 sm:h-48 bg-[#0F223A] overflow-hidden">
                    <ImageWithFallback
                      src={card.image}
                      alt={card.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackTitle={card.name}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                      <Camera className="w-3 h-3 text-[#E64838]" aria-hidden="true" />
                      <span>{card.badge}</span>
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                      <h3 className="font-display text-lg font-bold text-[#0F223A]">
                        {card.name}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0E5] border border-[#FFE0C7] text-xs font-semibold text-[#CF2514] tabular-nums">
                        {card.qty}
                      </span>
                    </div>

                    <dl className="space-y-2 text-xs sm:text-[13px]">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-[#64748B]">Type</dt>
                        <dd className="font-semibold text-[#0F223A] text-right">
                          {card.type}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-[#64748B]">Clamping force</dt>
                        <dd className="font-semibold text-[#0F223A] text-right tabular-nums">
                          {card.clampingForce}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-[#64748B]">Best for</dt>
                        <dd className="font-semibold text-[#0F223A] text-right">
                          {card.bestFor}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Technical Capabilities & Supporting Equipment (Full-Width Band) */}
          <div className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#DCE9F8]/50 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left: TECHNICAL CAPABILITIES — What our machines can produce */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                    Technical Capabilities
                  </p>
                </div>
                <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A] leading-tight mb-5">
                  What our machines{' '}
                  <span className="text-[#CF2514]">can produce</span>
                </h2>

                <div className="overflow-hidden rounded-2xl bg-white/85 border border-slate-200/80">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-slate-200/80">
                      {MACHINE_CAPABILITY_ROWS.map((row) => (
                        <tr
                          key={row.label}
                          className="hover:bg-[#F8FBFF] transition-colors"
                        >
                          <td className="py-3.5 px-4 text-xs sm:text-[13px] font-semibold text-[#0F223A] w-[38%] align-top">
                            {row.label}
                          </td>
                          <td className="py-3.5 px-4 text-xs sm:text-[13px] text-[#475569] align-top">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Right: SUPPORTING EQUIPMENT — Behind every good part */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                    Supporting Equipment
                  </p>
                </div>
                <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A] leading-tight mb-5">
                  Behind every <span className="text-[#CF2514]">good part</span>
                </h2>

                <div className="space-y-3">
                  {SUPPORTING_EQUIPMENT.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs flex items-start gap-3.5"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#0F223A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {item.badge}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-[#0F223A] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#475569] leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Equipment Gallery — On the shop floor (Full-Width Band) */}
          <div className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9">
            <div className="relative z-10 mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                  Equipment Gallery
                </p>
              </div>
              <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A]">
                On the <span className="text-[#CF2514]">shop floor</span>
              </h2>
            </div>

            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {SHOP_FLOOR_GALLERY.map((photo, index) => (
                <motion.div
                  key={photo.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-sm"
                >
                  <ImageWithFallback
                    src={photo.image}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackTitle={photo.label}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/75 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                    <Camera className="w-3 h-3 text-[#E64838]" aria-hidden="true" />
                    <span>{photo.label}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}

      <div
        className={
          showExtended
            ? 'py-6 sm:py-8 bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-t border-slate-200/70 text-[#0F223A]'
            : ''
        }
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            {/* Left Column: Narrative, Fleet Table & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                  Machinery
                </p>
              </div>
              <h2 className="font-display text-lg sm:text-xl xl:text-[26px] lg:whitespace-nowrap font-bold tracking-tight text-[#0F223A] leading-tight mb-2">
                Built for consistent, high-volume runs
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                Four injection moulding machines run across two shifts a day, supported by a material dryer, chiller and regrind equipment.
              </p>

              {/* Fleet Specification Table */}
              <div className="w-full mb-5">
                <div className="grid grid-cols-12 gap-3 pb-2 border-b border-[#CF2514] text-[11px] font-semibold tracking-[0.1em] uppercase text-[#64748B]">
                  <span className="col-span-3">Machine</span>
                  <span className="col-span-7">Type</span>
                  <span className="col-span-2 text-right">Qty</span>
                </div>

                <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
                  {MACHINE_FLEET_ROWS.map((row, index) => {
                    const isSelected = index === activeFleetIndex;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => handleSelectFleet(index)}
                        className={`w-full grid grid-cols-12 gap-3 py-2.5 text-left text-xs sm:text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#CF2514] ${isSelected
                          ? 'bg-[#FFF3EA] px-2 -mx-2 rounded-sm'
                          : 'hover:bg-slate-100/70 px-2 -mx-2 rounded-sm'
                          }`}
                      >
                        <span className="col-span-3 font-semibold text-[#0F223A] tabular-nums">
                          {row.tonnage}
                        </span>
                        <span className="col-span-7 text-[#334155]">{row.type}</span>
                        <span className="col-span-2 text-right font-semibold text-[#0F223A] tabular-nums">
                          {row.qty}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFleetModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F223A] bg-white border border-slate-300 hover:border-[#CF2514] hover:bg-[#CF2514] hover:text-white rounded-md shadow-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CF2514]"
              >
                View our machines
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Right Column: Contained Machinery Image Frame with Halftone Dot Circle Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[350px] xl:h-[380px] w-full rounded-xl overflow-hidden border border-slate-200/85 bg-[#0F223A] shadow-[0_14px_34px_rgba(15,23,42,0.12)]">
                {/* Base previous image so there is zero flash during halftone reveal */}
                <ImageWithFallback
                  src={transitionTick > 0 ? prevFleet.image : activeFleet.image}
                  alt={activeFleet.alt}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeFleet.caption}
                />

                {/* Halftone Dot Circle Reveal Overlay when switching machine types */}
                {transitionTick > 0 && (
                  <motion.div
                    key={`${activeFleet.id}-${transitionTick}`}
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 z-10"
                  >
                    <svg
                      viewBox="0 0 160 100"
                      preserveAspectRatio="xMidYMid slice"
                      className="w-full h-full block"
                      role="img"
                      aria-label={activeFleet.alt}
                    >
                      <defs>
                        <mask id={`${halftoneMaskBaseId}-${transitionTick}`}>
                          <rect x="0" y="0" width="160" height="100" fill="black" />
                          {HALFTONE_DOTS.map((dot) => (
                            <circle
                              key={dot.id}
                              cx={dot.cx}
                              cy={dot.cy}
                              r={3.1}
                              fill="white"
                              style={{
                                transformBox: 'fill-box',
                                transformOrigin: 'center',
                                transform: 'scale(0)',
                                animation: `halftoneScaleIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) ${dot.delay}s forwards`,
                              }}
                            />
                          ))}
                        </mask>
                      </defs>
                      <image
                        href={activeFleet.image}
                        x="0"
                        y="0"
                        width="160"
                        height="100"
                        preserveAspectRatio="xMidYMid slice"
                        mask={`url(#${halftoneMaskBaseId}-${transitionTick})`}
                      />
                    </svg>
                  </motion.div>
                )}

                {/* Subtle bottom scrim for caption legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#142331]/80 to-transparent pointer-events-none"
                />

                <div className="absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#142331]/90 border border-white/15 text-xs font-medium text-slate-200 backdrop-blur-xs">
                  <Camera className="w-3.5 h-3.5 text-[#E64838] shrink-0" aria-hidden="true" />
                  <span>{activeFleet.caption}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Screen Machinery & Auxiliary Equipment Overview */}
        {fleetModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="machinery-fleet-modal-title"
            className="fixed inset-0 z-50 w-full h-[100dvh] bg-[#F8FAFC] text-[#0F223A] overflow-hidden flex flex-col"
          >
            {/* Full-Width Top Bar */}
            <div className="shrink-0 w-full bg-[#0D1B2E] text-white border-b border-white/10 px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E64838]">
                  Machinery &amp; Equipment
                </p>
                <h3
                  id="machinery-fleet-modal-title"
                  className="font-display text-base sm:text-xl font-bold text-white truncate"
                >
                  Production Fleet &amp; Auxiliary Systems
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFleetModalOpen(false)}
                aria-label="Close machinery overview"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#CF2514] border border-white/20 hover:border-[#CF2514] text-xs font-semibold text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            {/* Full-Width Scrollable Fleet Grid */}
            <div className="flex-1 min-h-0 w-full overflow-y-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {MACHINERY_LIST.map((machine) => (
                  <div
                    key={machine.id}
                    className="group border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between bg-white shadow-xs hover:shadow-[0_12px_28px_rgba(15,23,42,0.10)] hover:border-[#CF2514]/50 transition-all duration-200"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                        <ImageWithFallback
                          src={machine.image}
                          alt={machine.alt}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          fallbackTitle={machine.name}
                        />
                      </div>
                      <div className="p-4 sm:p-5">
                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#CF2514] mb-1">
                          {machine.category}
                        </p>
                        <h4 className="font-display text-base font-bold text-[#0F223A] mb-1.5">
                          {machine.name}
                        </h4>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {machine.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setReturnToFleet(true);
                          setFleetModalOpen(false);
                          setSelectedMachine(machine);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F223A] hover:text-[#CF2514] transition-colors"
                      >
                        View Specifications
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFleetModalOpen(false);
                          onRequestQuote?.(`Enquiry regarding ${machine.name}`);
                        }}
                        className="text-xs font-semibold text-[#CF2514] hover:text-[#B01E10] transition-colors"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Full-Screen Individual Machine Specification View */}
        {selectedMachine && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="machine-modal-title"
            className="fixed inset-0 z-50 w-full h-[100dvh] bg-white text-[#0F223A] overflow-hidden flex flex-col"
          >
            {/* Full-Width Top Bar */}
            <div className="shrink-0 w-full bg-[#0D1B2E] text-white border-b border-white/10 px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#CF2514] shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#E64838] truncate">
                  {selectedMachine.category}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCloseMachineSpecs}
                aria-label="Close machine details"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#CF2514] border border-white/20 hover:border-[#CF2514] text-xs font-semibold text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            {/* Full-Width Two-Column Content */}
            <div className="flex-1 min-h-0 w-full flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
              {/* Left Full-Width / Full-Height Machine Image */}
              <div className="lg:col-span-6 relative h-44 sm:h-60 lg:h-full shrink-0 bg-[#0F223A] overflow-hidden">
                <ImageWithFallback
                  src={selectedMachine.image}
                  alt={selectedMachine.alt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/65 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-6 px-3 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold text-white">
                  {selectedMachine.category}
                </span>
              </div>

              {/* Right Full-Width Specifications Panel */}
              <div className="lg:col-span-6 flex-1 bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] p-4 sm:p-6 lg:px-10 lg:py-6 flex flex-col justify-between lg:justify-center lg:overflow-y-auto">
                <div>
                  <div className="inline-flex items-center gap-2 mb-1">
                    <span className="w-5 h-1 rounded-full bg-[#CF2514]" />
                    <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                      {selectedMachine.category}
                    </p>
                  </div>

                  <h3
                    id="machine-modal-title"
                    className="font-display text-xl sm:text-[26px] lg:text-3xl font-bold text-[#0F223A] tracking-tight mb-2"
                  >
                    {selectedMachine.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-3.5 sm:mb-4">
                    {selectedMachine.shortDescription}
                  </p>

                  <div className="bg-white border border-slate-200/90 rounded-xl divide-y divide-slate-200/80 shadow-xs mb-3.5">
                    {selectedMachine.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-3.5 py-2 sm:px-4 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 text-xs sm:text-sm"
                      >
                        <span className="font-medium text-[#475569]">{spec.label}</span>
                        <span className="font-mono text-xs sm:text-sm font-semibold text-[#0F223A] tabular-nums">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#64748B] mb-4 sm:mb-5">
                    {selectedMachine.notes}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 pb-2 lg:pb-0">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedMachine.name;
                      setSelectedMachine(null);
                      setReturnToFleet(false);
                      onRequestQuote?.(`Enquiry regarding ${name}`);
                    }}
                    className="flex-1 sm:flex-initial px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#CF2514] hover:bg-[#B01E10] rounded-full shadow-[0_6px_20px_rgba(207, 37, 20,0.3)] transition-colors text-center"
                  >
                    Enquire About Capacity
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseMachineSpecs}
                    className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F223A] bg-white hover:bg-slate-50 border border-slate-300 rounded-full transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
