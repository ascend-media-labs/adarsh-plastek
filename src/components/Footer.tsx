import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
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

            {/* Quick Contact & Original Brand Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {/* Phone */}
              <a
                href={`tel:${COMPANY_INFO.contact.phoneHref}`}
                aria-label="Call ADARSH PLASTEK"
                title="Call ADARSH PLASTEK"
                className="w-9 h-9 rounded-full bg-[#FF6200] border border-[#FF6200] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(255,98,0,0.35)] transition-transform duration-150 hover:scale-105"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Original WhatsApp Icon */}
              <a
                href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] border border-[#25D366] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] transition-transform duration-150 hover:scale-105"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="w-5 h-5 fill-current"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  aria-hidden="true"
                >
                  <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.56 29.44l6.923-1.816a13.28 13.28 0 0 0 6.52 1.712h.006c7.363 0 13.336-5.973 13.336-13.336 0-3.562-1.387-6.91-3.905-9.429A13.248 13.248 0 0 0 16.004 2.667zm7.808 18.88c-.328.923-1.912 1.765-2.648 1.872-.68.101-1.541.144-2.488-.157-.573-.182-1.309-.425-2.253-.832-3.963-1.712-6.55-5.702-6.747-5.965-.197-.264-1.613-2.144-1.613-4.091s1.021-2.904 1.384-3.3c.363-.397.792-.496 1.056-.496.264 0 .528.003.757.013.243.011.568-.093.888.677.328.792 1.117 2.728 1.216 2.925.099.197.165.427.032.691-.133.264-.199.427-.397.659-.197.232-.416.517-.595.693-.197.197-.403.411-.173.805.232.395 1.027 1.693 2.205 2.744 1.515 1.352 2.792 1.771 3.187 1.968.395.197.624.165.856-.099.232-.264.987-1.152 1.251-1.549.264-.395.528-.331.888-.197.363.133 2.299 1.085 2.693 1.283.395.197.659.296.757.461.099.165.099.957-.229 1.88z" />
                </svg>
              </a>

              {/* Original Gmail Icon */}
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                aria-label="Email ADARSH PLASTEK"
                title="Email via Gmail"
                className="w-9 h-9 rounded-full bg-white border border-white/80 flex items-center justify-center shadow-sm transition-transform duration-150 hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" aria-hidden="true">
                  <path fill="#4285F4" d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6V11l6 4.5L18 11v8.5h2.5A1.5 1.5 0 0 0 22 18V6.5a2 2 0 0 0-3.2-1.6L12 10 5.2 4.9A2 2 0 0 0 2 6.5Z" />
                  <path fill="#34A853" d="M18 11v8.5h2.5A1.5 1.5 0 0 0 22 18V8l-4 3Z" />
                  <path fill="#FBBC05" d="M18 11V5.5l.8-.6A2 2 0 0 1 22 6.5V8l-4 3Z" />
                  <path fill="#EA4335" d="M6 11V5.5L12 10l6-4.5V11l-6 4.5L6 11Z" />
                  <path fill="#C5221F" d="M2 6.5V8l4 3V5.5l-.8-.6A2 2 0 0 0 2 6.5Z" />
                </svg>
              </a>

              {/* Original LinkedIn Icon */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Connect on LinkedIn"
                title="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#0A66C2] border border-[#0A66C2] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(10,102,194,0.35)] transition-transform duration-150 hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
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
