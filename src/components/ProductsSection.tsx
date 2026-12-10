import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Box, Cog, Gauge, Wrench, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';
import { TrackerCard } from './TrackerCard';

const PRODUCT_ICONS: Record<string, typeof Gauge> = {
  'prod-lpg-valve': Gauge,
  'prod-lpg-regulator': Cog,
  'prod-custom-moulding': Box,
  'prod-insert-moulded': Wrench,
};

interface ProductsSectionProps {
  externalSelectedId?: string | null;
  onClearExternalSelected?: () => void;
  onRequestQuote: (productTitle: string) => void;
  onBackHome?: () => void;
}

const MATERIAL_GUIDE_ROWS = [
  {
    material: 'POM (acetal)',
    knownFor: 'Stiff, low friction, dimensionally stable',
    typicalUse: 'Valve spindles, guides, gears',
  },
  {
    material: 'Nylon',
    knownFor: 'Tough, wear- and heat-resistant',
    typicalUse: 'Bushes, housings, load-bearing parts',
  },
  {
    material: 'ABS',
    knownFor: 'Rigid, good surface finish',
    typicalUse: 'Covers, knobs, housings',
  },
  {
    material: 'PP',
    knownFor: 'Light, chemical-resistant',
    typicalUse: 'Caps, clips, general parts',
  },
  {
    material: 'HDPE',
    knownFor: 'Tough, impact-resistant',
    typicalUse: 'Caps, seals, general parts',
  },
];

export function ProductsSection({
  externalSelectedId,
  onClearExternalSelected,
  onRequestQuote,
  onBackHome,
}: ProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductCategory | null>(null);

  useEffect(() => {
    if (!externalSelectedId) return;
    const found = PRODUCT_CATEGORIES.find((p) => p.id === externalSelectedId);
    if (found) {
      setSelectedProduct(found);
    }
    onClearExternalSelected?.();
  }, [externalSelectedId, onClearExternalSelected]);

  return (
      <section id="products" className="w-full bg-white">
        {/* Dark-Navy Products Showcase Band (Full-Width) */}
        <div className="relative w-full bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border-b border-white/10 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-6">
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

                            <div className="relative z-10 flex flex-col gap-6">
                              {/* Top Header Row */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
                                <div className="min-w-0">
                                  <div className="inline-flex items-center gap-2.5 mb-1.5">
                                    <span className="w-2 h-2 rounded-full bg-[#CF2514]" />
                                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E64838]">
                                      Product Portfolio
                                    </p>
                                    <span className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#CF2514] to-transparent" />
                                  </div>

                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-white leading-tight">
                                      Injection Moulded Component Categories
                                    </h2>
                                    <p className="text-xs sm:text-sm text-slate-300/90 mt-1">
                                      Editable categories produced strictly to verified buyer drawings and tooling.
                                    </p>
                                  </div>

                                  {onBackHome && (
                                    <button
                                      type="button"
                                      onClick={onBackHome}
                                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-[#CF2514] border border-white/20 hover:border-[#CF2514] rounded-full transition-colors whitespace-nowrap shrink-0 w-fit focus-visible:outline-2 focus-visible:outline-white"
                                    >
                                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                      Back to Home
                                    </button>
                                  )}
                                </div>

                                {/* 4 Dark Glass Product Cards with Luminous Hover Glow Border */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                                  {PRODUCT_CATEGORIES.map((product, index) => {
                                    const Icon = PRODUCT_ICONS[product.id] || Box;
                                    return (
                                      <TrackerCard key={product.id} index={index}>
                                        <div>
                                          {/* Product Photography Area — Full Card Width & Taller Framing */}
                                          <div className="relative w-full h-52 sm:h-56 lg:h-60 overflow-hidden bg-slate-900/80 border-b border-white/10">
                                            <ImageWithFallback
                                              src={product.image}
                                              alt={product.alt}
                                              className={`w-full h-full object-cover ${product.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
                                              fallbackTitle={product.title}
                                            />
                                            <div
                                              aria-hidden="true"
                                              className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/65 via-transparent to-transparent"
                                            />
                                            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/20 text-[10px] font-semibold tracking-wide text-[#F59E95]">
                                              {product.categoryType}
                                            </span>
                                          </div>

                                          {/* Icon + Title + Description */}
                                          <div className="relative z-10 p-5 pb-4 flex items-start gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#CF2514]/12 border border-[#CF2514]/25 group-hover:bg-[#CF2514]/20 group-hover:border-[#CF2514]/55 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                                              <Icon className="w-4.5 h-4.5 text-[#E64838]" strokeWidth={1.8} aria-hidden="true" />
                                            </div>
                                            <div className="min-w-0">
                                              <h3 className="font-display text-sm sm:text-[15px] font-bold text-white leading-snug mb-1 group-hover:text-[#FFE4D1] transition-colors duration-200">
                                                {product.title}
                                              </h3>
                                              <p className="text-xs text-slate-300/90 leading-relaxed line-clamp-3">
                                                {product.shortDescription}
                                              </p>
                                            </div>
                                          </div>
                                        </div>

                                        {/* Card Footer: Explore More + Quote Pill */}
                                        <div className="relative z-10 px-4 pb-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                                          <button
                                            type="button"
                                            onClick={() => setSelectedProduct(product)}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E64838] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#CF2514]"
                                          >
                                            <span>Explore More</span>
                                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() => onRequestQuote(product.title)}
                                            className="px-3.5 py-1.5 rounded-full bg-[#CF2514] hover:bg-[#B01E10] text-xs font-semibold text-white shadow-[0_4px_14px_rgba(207, 37, 20,0.35)] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
                                          >
                                            Quote
                                          </button>
                                        </div>
                                      </TrackerCard>
                                    );
                                  })}
                        </div>
                      </div>
                    </div>

        {/* MATERIAL GUIDE — Choosing the right plastic (Full-Width) */ }
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border-b border-slate-200/70 overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#FFEAD8]/40 blur-3xl"
                    />

                    <div className="relative z-10 mb-5">
                      <div className="inline-flex items-center gap-2 mb-1">
                        <span className="w-6 h-1 rounded-full bg-[#CF2514]" />
                        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                          Material Guide
                        </p>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A]">
                        Choosing the <span className="text-[#CF2514]">right plastic</span>
                      </h2>
                    </div>

                    <div className="relative z-10 overflow-x-auto rounded-2xl bg-white/85 border border-slate-200/80">
                      <table className="w-full text-left border-collapse min-w-[540px]">
                        <thead>
                          <tr className="border-b-2 border-[#0F223A] bg-[#F5F8FC]">
                            <th className="py-3 px-4 sm:px-5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] w-[22%]">
                              Material
                            </th>
                            <th className="py-3 px-4 sm:px-5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] w-[42%]">
                              Known For
                            </th>
                            <th className="py-3 px-4 sm:px-5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] w-[36%]">
                              Typical Use
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80">
                          {MATERIAL_GUIDE_ROWS.map((row) => (
                            <tr
                              key={row.material}
                              className="hover:bg-[#F8FBFF] transition-colors"
                            >
                              <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm font-bold text-[#0F223A]">
                                {row.material}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-[#475569]">
                                {row.knownFor}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-[#475569]">
                                {row.typicalUse}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>

              {/* Product Category Full-Width Detail View */}
              {selectedProduct && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="product-modal-title"
                  className="fixed inset-0 z-50 w-full h-[100dvh] bg-white overflow-hidden flex flex-col"
                >
                  {/* Full-Width Top Bar */}
                  <div className="shrink-0 w-full bg-[#0D1B2E] text-white border-b border-white/10 px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-[#CF2514] shrink-0" />
                      <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#E64838] truncate">
                        {selectedProduct.categoryType}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      aria-label="Close product category details"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#CF2514] border border-white/20 hover:border-[#CF2514] text-xs font-semibold text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Close</span>
                    </button>
                  </div>

                  {/* Full-Width Two-Column Content */}
                  <div className="flex-1 min-h-0 w-full flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
                    {/* Left Full-Width / Full-Height Image */}
                    <div className="lg:col-span-6 relative h-40 sm:h-56 lg:h-full shrink-0 bg-[#0F223A] overflow-hidden">
                      <ImageWithFallback
                        src={selectedProduct.image}
                        alt={selectedProduct.alt}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/65 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-6 px-3 py-1 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold text-white">
                        {selectedProduct.categoryType}
                      </span>
                    </div>

                    {/* Right Full-Width Details Panel */}
                    <div className="lg:col-span-6 flex-1 bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] p-4 sm:p-6 lg:px-10 lg:py-6 flex flex-col justify-between lg:justify-center lg:overflow-y-auto">
                      <div>
                        <div className="inline-flex items-center gap-2 mb-1">
                          <span className="w-5 h-1 rounded-full bg-[#CF2514]" />
                          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#CF2514]">
                            {selectedProduct.categoryType}
                          </p>
                        </div>

                        <h3
                          id="product-modal-title"
                          className="font-display text-xl sm:text-[26px] lg:text-3xl font-bold text-[#0F223A] tracking-tight mb-2"
                        >
                          {selectedProduct.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-3 sm:mb-4">
                          {selectedProduct.fullDescription}
                        </p>

                        <div className="mb-3 sm:mb-4">
                          <h4 className="text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] mb-1.5 sm:mb-2">
                            Typical Component Scope
                          </h4>
                          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                            {selectedProduct.applications.map((item) => (
                              <div
                                key={item}
                                className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 bg-white border border-slate-200/90 rounded-lg text-[11px] sm:text-sm font-semibold text-[#0F223A] shadow-xs leading-snug"
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-2.5 sm:p-3.5 bg-white border border-slate-200/90 rounded-xl shadow-xs mb-4 sm:mb-5">
                          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.1em] uppercase text-[#64748B] mb-0.5">
                            Material Specification Scope
                          </p>
                          <p className="font-mono text-[11px] sm:text-sm font-medium text-[#0F223A]">
                            {selectedProduct.materialOptionsPlaceholder}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 pb-2 lg:pb-0">
                        <button
                          type="button"
                          onClick={() => {
                            const title = selectedProduct.title;
                            setSelectedProduct(null);
                            onRequestQuote(title);
                          }}
                          className="flex-1 sm:flex-initial px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#CF2514] hover:bg-[#B01E10] rounded-full shadow-[0_6px_20px_rgba(207, 37, 20,0.3)] transition-colors text-center"
                        >
                          Get a Quote for This Category
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(null)}
                          className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F223A] bg-white hover:bg-slate-50 border border-slate-300 rounded-full transition-colors"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
            );
}
