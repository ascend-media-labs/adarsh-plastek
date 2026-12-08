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
      <section id="products" className="py-5 sm:py-6 bg-white border-b border-slate-100">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
              {/* Dark-Navy Products Showcase Card (Matching Home Page Theme) */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#0D1B2E] via-[#12243B] to-[#091422] border border-white/10 shadow-[0_22px_60px_rgba(9,20,34,0.32)] overflow-hidden p-5 sm:p-7 lg:p-8">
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
                className="pointer-events-none absolute -right-16 -bottom-20 w-80 h-80 rounded-full bg-[#FF6200]/14 blur-[100px]"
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
                                    <span className="w-2 h-2 rounded-full bg-[#FF6200]" />
                                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FF8A3D]">
                                      Product Portfolio
                                    </p>
                                    <span className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#FF6200] to-transparent" />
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
                                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-[#FF6200] border border-white/20 hover:border-[#FF6200] rounded-full transition-colors whitespace-nowrap shrink-0 w-fit focus-visible:outline-2 focus-visible:outline-white"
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
                                            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1726]/80 backdrop-blur-md border border-white/20 text-[10px] font-semibold tracking-wide text-[#FDBA8C]">
                                              {product.categoryType}
                                            </span>
                                          </div>

                                          {/* Icon + Title + Description */}
                                          <div className="relative z-10 p-5 pb-4 flex items-start gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#FF6200]/12 border border-[#FF6200]/25 group-hover:bg-[#FF6200]/20 group-hover:border-[#FF6200]/55 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                                              <Icon className="w-4.5 h-4.5 text-[#FF8A3D]" strokeWidth={1.8} aria-hidden="true" />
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
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A3D] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FF6200]"
                                          >
                                            <span>Explore More</span>
                                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() => onRequestQuote(product.title)}
                                            className="px-3.5 py-1.5 rounded-full bg-[#FF6200] hover:bg-[#E55800] text-xs font-semibold text-white shadow-[0_4px_14px_rgba(255,98,0,0.35)] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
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

        {/* MATERIAL GUIDE — Choosing the right plastic */ }
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-6 sm:mt-8 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-5 sm:p-6 lg:p-8"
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
                        <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                        <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                          Material Guide
                        </p>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl xl:text-[26px] font-bold tracking-tight text-[#0F223A]">
                        Choosing the <span className="text-[#FF6200]">right plastic</span>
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
      </div>

              {/* Product Category Detail Modal */}
              {selectedProduct && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="product-modal-title"
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#142331]/70 backdrop-blur-[2px]"
                  onClick={() => setSelectedProduct(null)}
                >
                  <div
                    className="bg-white border border-slate-200 rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                      <ImageWithFallback
                        src={selectedProduct.image}
                        alt={selectedProduct.alt}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(null)}
                        aria-label="Close product category details"
                        className="absolute top-3 right-3 w-10 h-10 rounded bg-white/90 text-[#142331] hover:bg-[#D9570B] hover:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="p-6 sm:p-8">
                      <p className="text-xs font-semibold text-[#D9570B] mb-1">
                        {selectedProduct.categoryType}
                      </p>
                      <h3
                        id="product-modal-title"
                        className="font-display text-2xl font-bold text-[#142331] mb-3"
                      >
                        {selectedProduct.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {selectedProduct.fullDescription}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-xs font-semibold tracking-wide text-slate-500 mb-3">
                          Typical Component Scope
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedProduct.applications.map((item) => (
                            <div
                              key={item}
                              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded text-sm font-medium text-[#142331]"
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-200 rounded mb-6">
                        <p className="text-xs font-medium text-slate-500 mb-1">
                          Material Specification Scope
                        </p>
                        <p className="font-mono text-xs sm:text-sm text-[#142331]">
                          {selectedProduct.materialOptionsPlaceholder}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(null)}
                          className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#142331] border border-slate-300 rounded transition-colors"
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const title = selectedProduct.title;
                            setSelectedProduct(null);
                            onRequestQuote(title);
                          }}
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D9570B] hover:bg-[#BF4A07] rounded transition-colors"
                        >
                          Get a Quote for This Category
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
            );
}
