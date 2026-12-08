import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface WhyChooseItem {
  lead: string;
  text: string;
}

const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    lead: 'Over 25 years in LPG components.',
    text: 'We know the fits and finishes valve and regulator makers need.',
  },
  {
    lead: 'Trusted by established manufacturers.',
    text: 'Regular supplier to Trans Valves India, Kabsons Gas Equipment and Hemair Systems.',
  },
  {
    lead: 'Fast turnaround.',
    text: 'Most orders are delivered within a week.',
  },
  {
    lead: 'Practical order sizes.',
    text: 'A minimum order of 3,000 pieces suits regular and trial runs.',
  },
  {
    lead: 'Direct with the owner.',
    text: 'Talk straight to the person running the machines.',
  },
];

const QUALITY_CHECKS: string[] = [
  'Every batch checked with gauges and a digital vernier',
  'Dimensional accuracy within ±0.1 mm',
  'Material dried before moulding for consistent parts',
  'Two production shifts a day',
  'Delivery within a week of order',
];

function OrangeCheckBadge() {
  return (
    <span
      aria-hidden="true"
      className="w-[18px] h-[18px] rounded-full bg-[#D9570B] text-white inline-flex items-center justify-center shrink-0 mt-0.5"
    >
      <Check className="w-3 h-3 stroke-[2.75]" />
    </span>
  );
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="py-3 sm:py-3.5 bg-white border-b border-slate-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Left Column: Why Choose Us Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9570B] mb-1">
              Why Choose Us
            </p>
            <h2 className="font-display text-lg sm:text-xl xl:text-[25px] lg:whitespace-nowrap font-bold tracking-tight text-[#142331] leading-tight mb-3">
              Why manufacturers work with Adarsh Plastek
            </h2>

            <ul className="space-y-2.5">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li key={item.lead} className="flex items-start gap-3">
                  <OrangeCheckBadge />
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <strong className="font-semibold text-[#142331]">
                      {item.lead}
                    </strong>{' '}
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Quality Checked Before Every Dispatch Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#F4F3F0] border border-slate-200/80 rounded-xl p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9570B] mb-1">
                Quality
              </p>
              <h3 className="font-display text-lg sm:text-xl xl:text-2xl lg:whitespace-nowrap font-bold tracking-tight text-[#142331] mb-3">
                Checked before every dispatch
              </h3>

              <ul className="space-y-2">
                {QUALITY_CHECKS.map((checkItem) => (
                  <li key={checkItem} className="flex items-start gap-3">
                    <OrangeCheckBadge />
                    <span className="text-xs sm:text-sm text-[#142331] leading-relaxed">
                      {checkItem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
