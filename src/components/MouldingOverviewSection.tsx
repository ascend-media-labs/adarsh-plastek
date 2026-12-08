import { motion } from 'motion/react';
import { Box, Cog, Layers, Wrench } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface MouldingHighlight {
  number: string;
  title: string;
  description: string;
  icon: typeof Cog;
}

const MOULDING_HIGHLIGHTS: MouldingHighlight[] = [
  {
    number: '01',
    title: '4 moulding machines',
    description: '50 T to 120 T clamping force, horizontal and vertical.',
    icon: Cog,
  },
  {
    number: '02',
    title: '20 g to 150 g parts',
    description: 'Small precise components through to medium-sized parts.',
    icon: Box,
  },
  {
    number: '03',
    title: '5 engineering plastics',
    description: 'POM, Nylon, ABS, PP and HDPE.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Insert moulding',
    description: 'Metal inserts moulded into plastic parts in one cycle.',
    icon: Wrench,
  },
];

export function MouldingOverviewSection() {
  return (
    <section
      aria-label="Capabilities overview"
      className="relative py-7 sm:py-9 lg:py-10 bg-gradient-to-b from-[#F5F8FC] to-[#EEF3F9] border-b border-slate-200/80 overflow-hidden"
    >
      {/* Top-Right Decorative Machinery Backdrop with Curved Orange Arc */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 right-0 w-[44%] max-w-[620px] h-[210px] overflow-hidden"
      >
        <div className="relative w-full h-full">
          <ImageWithFallback
            src="/src/assets/images/machinery_moulding_press_1796705663872.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-35 saturate-50"
            fallbackTitle="Injection Moulding Press"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F8FC] via-[#F5F8FC]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EEF3F9] via-transparent to-transparent" />
          <svg
            viewBox="0 0 600 210"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path
              d="M 110 210 C 175 110, 290 35, 470 0"
              fill="none"
              stroke="#FF6200"
              strokeWidth="2.5"
              strokeOpacity="0.45"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <div className="mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="w-[3px] h-3.5 rounded-full bg-[#FF6200]" />
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C8530A]">
              Capabilities
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-[28px] lg:whitespace-nowrap font-bold tracking-tight text-[#0F223A]">
            What we can mould for you
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-1">
            Precision horizontal and vertical injection moulding across engineering thermoplastics.
          </p>
        </div>

        {/* 4 Elevated Capability Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {MOULDING_HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-2xl border border-slate-200/75 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_36px_rgba(15,23,42,0.11)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FFF0E5] border border-[#FFE0C7] group-hover:bg-[#FFE4D1] group-hover:scale-105 transition-all duration-300 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#1E293B]" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-xs font-bold text-[#FF6200] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-[15px] sm:text-base font-bold text-[#0F223A] mt-0.5 mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
