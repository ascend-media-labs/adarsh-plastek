import { ArrowRight, Box, Cog, Gauge, Wrench } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { TrackerCard } from './TrackerCard';

interface FeaturedProduct {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: typeof Gauge;
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'fp-valve',
    tag: 'Valve components',
    title: 'LPG self-closing valve components',
    description: 'Precision plastic parts for LPG cylinder self-closing valves.',
    image: '/src/assets/images/product_lpg_valve_parts_1796707096632.jpg',
    alt: 'Precision injection moulded POM and Nylon parts for LPG self-closing cylinder valves',
    icon: Gauge,
  },
  {
    id: 'fp-regulator',
    tag: 'Regulator parts',
    title: 'LPG regulator components',
    description: 'Moulded parts for domestic LPG regulators.',
    image: '/src/assets/images/product_lpg_regulator_parts_1796707097894.jpg',
    alt: 'Injection moulded control knobs, diaphragm caps, and guide rings for domestic LPG regulators',
    icon: Cog,
  },
  {
    id: 'fp-custom',
    tag: 'Custom parts',
    title: 'Custom moulding & job work',
    description: 'Components made to your drawing or sample. MOQ 3,000 pieces.',
    image: '/src/assets/images/product_custom_job_work_1796707098386.jpg',
    alt: 'Custom injection moulded enclosures and metal insert-moulded plastic parts beside technical drawings',
    icon: Box,
  },
  {
    id: 'fp-insert',
    tag: 'Insert-moulded parts',
    title: 'Insert-moulded components',
    description: 'Plastic parts moulded around metal inserts in a single cycle.',
    image: '/src/assets/images/product_precision_connectors_1796707097240.jpg',
    alt: 'Insert-moulded plastic components with metal bushes, studs, and threaded inserts',
    icon: Wrench,
  },
];

interface FeaturedProductsSectionProps {
  onViewAll: () => void;
  onEnquire: (productTitle: string) => void;
}

export function FeaturedProductsSection({
  onViewAll,
  onEnquire,
}: FeaturedProductsSectionProps) {
  return (
    <section
      aria-label="Featured products"
      className="relative w-full bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border-b border-white/10 overflow-hidden py-5 sm:py-6"
    >
          {/* Subtle Architectural Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Subtle Left Machinery Backdrop */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-[30%] overflow-hidden"
          >
            <ImageWithFallback
              src="/src/assets/images/machinery_moulding_press_1796705663872.jpg"
              alt=""
              className="w-full h-full object-cover opacity-20 saturate-50"
              fallbackTitle="Machinery"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2E]/40 via-[#0D1B2E]/85 to-[#0D1B2E]" />
          </div>

          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-20 w-80 h-80 rounded-full bg-[#CF2514]/14 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/3 -top-24 w-72 h-72 rounded-full bg-[#38BDF8]/10 blur-[90px]"
          />

          <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col gap-6">
            {/* Top Single-Row Header: Text Left + View All CTA Right */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2.5 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#CF2514]" />
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E64838]">
                    Products
                  </p>
                  <span className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#CF2514] to-transparent" />
                </div>

                <div className="flex flex-col lg:flex-row lg:items-baseline lg:gap-4">
                  <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white leading-tight whitespace-nowrap">
                    Featured products
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mt-1 lg:mt-0">
                    Core LPG valve, regulator, and custom moulded components produced to specification.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onViewAll}
                className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#CF2514] to-[#E03A29] hover:from-[#B01E10] hover:to-[#CF2514] rounded-full shadow-[0_6px_22px_rgba(207, 37, 20,0.38)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View all products</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Full-Width 4 Premium Dark Glass Product Cards with Hover Glow Border */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {FEATURED_PRODUCTS.map((product, index) => {
                const Icon = product.icon;
                return (
                  <TrackerCard key={product.id} index={index}>
                    {/* Product Photography Area — Full Card Width & Taller Framing */}
                    <div className="relative w-full h-52 sm:h-56 lg:h-60 overflow-hidden bg-slate-900/80 border-b border-white/10">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.alt}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        fallbackTitle={product.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/65 via-transparent to-transparent"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/20 text-[10px] font-semibold tracking-wide text-[#F59E95]">
                        {product.tag}
                      </span>
                    </div>

                    {/* Bottom Card Info + Circular Orange Action */}
                    <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-3 flex-1 min-h-[144px]">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="w-9 h-9 rounded-lg bg-[#CF2514]/12 border border-[#CF2514]/25 group-hover:bg-[#CF2514]/20 group-hover:border-[#CF2514]/55 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                          <Icon className="w-4.5 h-4.5 text-[#E64838]" strokeWidth={1.8} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-sm sm:text-[15px] font-bold text-white leading-snug mb-1 group-hover:text-[#FFE4D1] transition-colors duration-200">
                            {product.title}
                          </h3>
                          <p className="text-xs text-slate-300/90 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEnquire(product.title)}
                        aria-label={`Enquire about ${product.title}`}
                        title={`Enquire about ${product.title}`}
                        className="w-9 h-9 rounded-full bg-[#CF2514] hover:bg-[#B01E10] text-white flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(207, 37, 20,0.4)] group-hover:shadow-[0_0_20px_rgba(207, 37, 20,0.65)] transition-all duration-200 group-hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </TrackerCard>
                );
              })}
            </div>
          </div>
    </section>
  );
}
