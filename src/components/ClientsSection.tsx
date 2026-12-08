import { motion } from 'motion/react';
import { Building2, MapPin } from 'lucide-react';

interface ClientEntry {
  name: string;
  location: string;
}

const CLIENTS_LIST: ClientEntry[] = [
  {
    name: 'TRANS VALVES INDIA PVT LTD',
    location: 'Jeedimetla IDA, Hyderabad',
  },
  {
    name: 'KABSONS GAS EQUIPMENT PVT LTD',
    location: 'Gandhinagar IDA, Hyderabad',
  },
  {
    name: 'HEMAIR SYSTEMS',
    location: 'Bollaram, Hyderabad',
  },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="py-5 sm:py-6 bg-white border-b border-slate-100"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-7 lg:p-8">
          {/* Subtle decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          <div className="relative z-10">
            {/* Section Header */}
            <div className="mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Our Clients
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F223A] leading-tight">
                Trusted by established{' '}
                <span className="text-[#FF6200]">industrial manufacturers</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                Regular polymer component supply partner for leading valve and gas equipment makers.
              </p>
            </div>

            {/* 3 Premium Client Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
              {CLIENTS_LIST.map((client, index) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.06, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative bg-white rounded-2xl border border-slate-200/85 p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)] hover:border-[#FF6200]/55 hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#FF6200] to-[#FF8A3D] mb-4 group-hover:w-20 transition-all duration-300" />

                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#FFF0E5] border border-[#FFE0C7] group-hover:bg-[#FFE4D1] flex items-center justify-center shrink-0 transition-colors">
                      <Building2 className="w-5 h-5 text-[#FF6200]" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-sm sm:text-[15px] font-bold tracking-wide uppercase text-[#0F223A] group-hover:text-[#FF6200] transition-colors leading-snug">
                        {client.name}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-[#475569] mt-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6200] shrink-0" aria-hidden="true" />
                        <span>{client.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
