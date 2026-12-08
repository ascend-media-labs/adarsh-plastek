import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '../data/companyData';
import { AdarshPlastekLogo } from './AdarshPlastekLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectProductCategory: (categoryId: string) => void;
}

export function Footer({ onNavigate, onSelectProductCategory }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#0D1B2E] via-[#0B1727] to-[#07101C] text-white overflow-hidden">
      {/* Subtle Top Orange Accent Line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF6200] to-transparent opacity-70"
      />

      {/* Subtle Architectural Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#FF6200]/10 blur-[110px]"
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:py-9">
        {/* Top CTA Banner */}
        <div className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-5 sm:p-6 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#FF6200]" />
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#FF8A3D]">
                Ready for Production
              </p>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
              Need precision plastic components or custom moulding?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-full shadow-[0_6px_20px_rgba(255,98,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <a
              href={`tel:${COMPANY_INFO.contact.phoneHref}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 rounded-full transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
              <span>94944 40571</span>
            </a>
          </div>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-7 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="inline-block focus-visible:outline-2 focus-visible:outline-white rounded-sm"
            >
              <AdarshPlastekLogo variant="footer" />
            </a>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY_INFO.shortAbout}
            </p>

            {/* Quick Contact Pills */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`tel:${COMPANY_INFO.contact.phoneHref}`}
                aria-label="Call ADARSH PLASTEK"
                title="Call ADARSH PLASTEK"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#FF6200] hover:border-[#FF6200] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                aria-label="Email ADARSH PLASTEK"
                title="Email"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#FF6200] hover:border-[#FF6200] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 rounded-full bg-[#FF6200]" />
              <h3 className="font-display text-xs font-bold tracking-[0.12em] uppercase text-white">
                Quick Links
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'machinery', label: 'Machinery' },
                { id: 'capabilities', label: 'Capabilities' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-[#FF8A3D] transition-colors inline-flex items-center gap-1.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 rounded-full bg-[#FF6200]" />
              <h3 className="font-display text-xs font-bold tracking-[0.12em] uppercase text-white">
                Products
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('products');
                      onSelectProductCategory(category.id);
                    }}
                    className="text-left hover:text-[#FF8A3D] transition-colors"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-4 h-0.5 rounded-full bg-[#FF6200]" />
              <h3 className="font-display text-xs font-bold tracking-[0.12em] uppercase text-white">
                Works &amp; Contact
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF8A3D] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.contact.addressLine1} {COMPANY_INFO.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#FF8A3D] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF8A3D] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="hover:text-[#FF8A3D] transition-colors break-all"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FF8A3D] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-5 pr-14 sm:pr-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p className="tabular-nums">
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-[#FF8A3D] font-semibold tracking-wider">
            {COMPANY_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
