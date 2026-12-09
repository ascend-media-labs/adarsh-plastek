import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

interface ClientEntry {
  id: string;
  name: string;
  location: string;
  sector: string;
  logo: ReactNode;
}

const CLIENTS_LIST: ClientEntry[] = [
  {
    id: 'trans-valves',
    name: 'TRANS VALVES INDIA PVT LTD',
    location: 'Jeedimetla IDA, Hyderabad',
    sector: 'Valve Components',
    logo: (
      <svg
        viewBox="0 0 260 64"
        className="w-full max-w-[230px] h-14"
        role="img"
        aria-label="Trans Valves India Pvt Ltd logo"
      >
        {/* Precision Valve Emblem */}
        <g transform="translate(4, 6)">
          <rect x="0" y="0" width="52" height="52" rx="12" fill="#0F223A" />
          <circle cx="26" cy="26" r="16" fill="none" stroke="#FF6200" strokeWidth="3" />
          <circle cx="26" cy="26" r="5" fill="#FFFFFF" />
          <line x1="26" y1="10" x2="26" y2="21" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="26" y1="31" x2="26" y2="42" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="10" y1="26" x2="21" y2="26" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="31" y1="26" x2="42" y2="26" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        {/* Wordmark */}
        <text
          x="68"
          y="29"
          fill="#0F223A"
          fontSize="17"
          fontWeight="800"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="0.6"
        >
          TRANS VALVES
        </text>
        <rect x="68" y="34" width="28" height="2.5" rx="1.25" fill="#FF6200" />
        <text
          x="68"
          y="48"
          fill="#64748B"
          fontSize="10"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="1.6"
        >
          INDIA PVT. LTD.
        </text>
      </svg>
    ),
  },
  {
    id: 'kabsons',
    name: 'KABSONS GAS EQUIPMENT PVT LTD',
    location: 'Gandhinagar IDA, Hyderabad',
    sector: 'Gas Equipment',
    logo: (
      <svg
        viewBox="0 0 260 64"
        className="w-full max-w-[230px] h-14"
        role="img"
        aria-label="Kabsons Gas Equipment Pvt Ltd logo"
      >
        {/* Gas Regulator & Flame Shield Emblem */}
        <g transform="translate(4, 6)">
          <rect x="0" y="0" width="52" height="52" rx="12" fill="#FFF3EA" stroke="#FFD6B8" strokeWidth="1.5" />
          <path
            d="M26 9C26 9 37 19.5 37 28.5C37 34.8 32.1 40 26 40C19.9 40 15 34.8 15 28.5C15 19.5 26 9 26 9Z"
            fill="#0F223A"
          />
          <path
            d="M26 19C26 19 31.5 24.5 31.5 29.2C31.5 32.4 29 35 26 35C23 35 20.5 32.4 20.5 29.2C20.5 24.5 26 19 26 19Z"
            fill="#FF6200"
          />
          <rect x="17" y="42" width="18" height="3" rx="1.5" fill="#0F223A" />
        </g>
        {/* Wordmark */}
        <text
          x="68"
          y="29"
          fill="#0F223A"
          fontSize="20"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="1.2"
        >
          KABSONS
        </text>
        <rect x="68" y="34" width="32" height="2.5" rx="1.25" fill="#FF6200" />
        <text
          x="68"
          y="48"
          fill="#64748B"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="1.2"
        >
          GAS EQUIPMENT PVT. LTD.
        </text>
      </svg>
    ),
  },
  {
    id: 'hemair',
    name: 'HEMAIR SYSTEMS',
    location: 'Bollaram, Hyderabad',
    sector: 'Air & Pneumatic Systems',
    logo: (
      <svg
        viewBox="0 0 260 64"
        className="w-full max-w-[230px] h-14"
        role="img"
        aria-label="Hemair Systems logo"
      >
        {/* Airflow / Turbine Hex Emblem */}
        <g transform="translate(4, 6)">
          <polygon
            points="26,2 48,14 48,38 26,50 4,38 4,14"
            fill="#0F223A"
          />
          <path
            d="M14 21H34C36.5 21 38 19.5 38 17.5C38 15.5 36.5 14 34.5 14"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M14 27H38"
            fill="none"
            stroke="#FF6200"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M14 33H32C34.5 33 36 34.5 36 36.5C36 38.5 34.5 40 32.5 40"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
        {/* Wordmark */}
        <text
          x="68"
          y="29"
          fill="#0F223A"
          fontSize="20"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="1.4"
        >
          HEMAIR
        </text>
        <rect x="68" y="34" width="30" height="2.5" rx="1.25" fill="#FF6200" />
        <text
          x="68"
          y="48"
          fill="#64748B"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="2.4"
        >
          SYSTEMS
        </text>
      </svg>
    ),
  },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden py-7 sm:py-9"
    >
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10">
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

        {/* 3 Premium Client Logo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {CLIENTS_LIST.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.06, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative bg-white rounded-2xl border border-slate-200/85 p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)] hover:border-[#FF6200]/55 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#FF6200] to-[#FF8A3D] group-hover:w-20 transition-all duration-300" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8530A] bg-[#FFF4EB] border border-[#FFE0C7] px-2.5 py-0.5 rounded-full">
                    {client.sector}
                  </span>
                </div>

                {/* Brand Logo Stage */}
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 px-4 py-3.5 flex items-center justify-center group-hover:bg-white group-hover:border-[#FFD6B8] transition-colors">
                  {client.logo}
                </div>
              </div>

              {/* Location Footer */}
              <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-[#475569]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6200] shrink-0" aria-hidden="true" />
                  <span>{client.location}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#0F223A]/60">
                  OEM Partner
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
