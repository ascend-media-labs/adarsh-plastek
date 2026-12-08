import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Upload,
} from 'lucide-react';

interface ContactQuoteSectionProps {
  prefilledRequirement?: string;
  bgVariant?: 'white' | 'subtle';
  showExtended?: boolean;
  onBackHome?: () => void;
}

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  requirement: string;
  material: string;
  estimatedQuantity: string;
  drawingFileName: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const PRODUCT_OPTIONS = [
  'LPG valve components',
  'LPG regulator components',
  'Custom moulding & job work',
  'Insert-moulded components',
  'Other engineering components',
];

const MATERIAL_OPTIONS = [
  'Not sure',
  'POM (acetal)',
  'Nylon',
  'ABS',
  'PP',
  'HDPE',
];

const CONTACT_EMAIL = 'adarshplastek99@gmail.com';
const PRIMARY_PHONE_HREF = '+919494440571';
const WHATSAPP_NUMBER = '919494440571';

export function ContactQuoteSection({
  prefilledRequirement = '',
  showExtended = false,
  onBackHome,
}: ContactQuoteSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    requirement: prefilledRequirement || PRODUCT_OPTIONS[0],
    material: MATERIAL_OPTIONS[0],
    estimatedQuantity: '',
    drawingFileName: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormState | null>(null);

  useEffect(() => {
    if (prefilledRequirement) {
      setForm((prev) => ({ ...prev, requirement: prefilledRequirement }));
      setValidatedSummary(null);
    }
  }, [prefilledRequirement]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (values.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(values.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }
    if (!values.requirement.trim()) {
      nextErrors.requirement = 'Please select a product or part required.';
    }
    if (!values.estimatedQuantity.trim()) {
      nextErrors.estimatedQuantity = 'Please enter quantity required (min. 3,000).';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      drawingFileName: file ? file.name : '',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedSummary(null);
      return;
    }
    setErrors({});
    setValidatedSummary({ ...form });
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(
      `Enquiry — ${data.requirement} (${data.companyName || data.fullName})`
    );
    const body = encodeURIComponent(
      `Name: ${data.fullName}\nCompany: ${data.companyName || '-'}\nPhone: ${data.phone}\nEmail: ${data.email || '-'}\nProduct / Part: ${data.requirement}\nMaterial: ${data.material}\nQuantity Required: ${data.estimatedQuantity}\nDrawing / Photo: ${data.drawingFileName || 'None attached'}\n\nMessage:\n${data.message || '-'}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (data: FormState) => {
    const text = encodeURIComponent(
      `Hello ADARSH PLASTEK, I would like a quote.\nName: ${data.fullName}\nCompany: ${data.companyName || '-'}\nPhone: ${data.phone}\nProduct: ${data.requirement}\nMaterial: ${data.material}\nQuantity: ${data.estimatedQuantity}\nDetails: ${data.message || '-'}`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const inputBaseClass =
    'w-full px-3 py-2 text-xs sm:text-sm bg-white border rounded-xl text-[#0F223A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF6200]/25 focus:border-[#FF6200] transition-colors';

  return (
    <section
      id="contact"
      className={
        showExtended
          ? 'bg-white border-b border-slate-100'
          : 'py-3 sm:py-4 bg-white border-b border-slate-100'
      }
    >
      {showExtended && (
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
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#FF6200]/14 blur-[90px]"
          />

          <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-7 lg:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400"
                >
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6200] rounded-xs"
                  >
                    Home
                  </button>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#FF8A3D] font-semibold">Contact</span>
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
                Contact Us
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                Send your drawing or sample for a quote. We reply within one working day.
              </p>
            </div>

            {/* Right Blueprint Line-Art Illustration */}
            <div className="hidden md:block shrink-0" aria-hidden="true">
              <svg
                width="320"
                height="112"
                viewBox="0 0 320 112"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-90"
              >
                <line x1="8" y1="100" x2="312" y2="100" stroke="#475569" strokeWidth="1.2" />
                <rect x="34" y="64" width="28" height="20" stroke="#FF6200" strokeWidth="1.5" fill="#FF6200" fillOpacity="0.08" />
                <rect x="92" y="64" width="28" height="20" stroke="#475569" strokeWidth="1.2" />
                <rect x="148" y="64" width="24" height="36" stroke="#475569" strokeWidth="1.2" />
                <rect x="196" y="16" width="20" height="84" stroke="#475569" strokeWidth="1.2" />
                <rect x="234" y="52" width="66" height="48" stroke="#475569" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        </motion.div>
      )}

      <div
        className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 space-y-4 ${
          showExtended ? 'py-4 sm:py-5' : ''
        }`}
      >

        {/* Main Contact Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFE] to-[#EFF5FC] border border-slate-200/80 shadow-[0_14px_42px_rgba(15,23,42,0.06)] overflow-hidden p-4 sm:p-5 lg:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-[#DCE9F8]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#FFEAD8]/40 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: GET IN TOUCH — Talk to us directly */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="w-6 h-1 rounded-full bg-[#FF6200]" />
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8530A]">
                  Get in Touch
                </p>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F223A] leading-tight mb-4">
                Talk to us <span className="text-[#FF6200]">directly</span>
              </h2>

              <div className="space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Works address
                    </p>
                    <p className="text-xs font-semibold text-[#0F223A] leading-snug mt-0.5">
                      # 07-066/1/A/NR, Plot No. 778/Part, Sy. No. 242, Subhashnagar, Quthbullapur (GHMC), Medchal Dist., Hyderabad, Telangana – 500055
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <Navigation className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Landmark
                    </p>
                    <p className="text-xs font-semibold text-[#0F223A] mt-0.5">
                      Pipeline Road
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Phone
                    </p>
                    <p className="text-xs font-semibold text-[#0F223A] mt-0.5 tabular-nums">
                      <a href={PRIMARY_PHONE_HREF} className="hover:text-[#FF6200] transition-colors">
                        94944 40571
                      </a>
                      {' · '}
                      <a href="tel:+919676892363" className="hover:text-[#FF6200] transition-colors">
                        96768 92363
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      WhatsApp
                    </p>
                    <p className="text-xs font-semibold text-[#0F223A] mt-0.5 tabular-nums">
                      94944 40571 · 96768 92363
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-xs font-semibold text-[#0F223A] hover:text-[#FF6200] transition-colors mt-0.5 inline-block break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E5] border border-[#FFE0C7] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Working hours
                    </p>
                    <p className="text-xs font-semibold text-[#0F223A] mt-0.5">
                      Monday–Saturday, 9:00 AM – 9:00 PM · Sunday closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <a
                  href={PRIMARY_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-xl shadow-[0_6px_18px_rgba(255,98,0,0.28)] transition-all duration-150"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-sm transition-all duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Right Column: Elevated White Enquiry Form Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/85 shadow-[0_14px_38px_rgba(15,23,42,0.08)] p-4 sm:p-5 lg:p-6">
              <div className="mb-3.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F223A]">
                  Send an enquiry
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Share your requirement and we&apos;ll reply with a quote.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-companyName"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Company name
                    </label>
                    <input
                      id="contact-companyName"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Company"
                      className={`${inputBaseClass} border-slate-200`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      className={`${inputBaseClass} ${
                        errors.phone ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-requirement"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Product / part required *
                    </label>
                    <select
                      id="contact-requirement"
                      name="requirement"
                      value={
                        PRODUCT_OPTIONS.includes(form.requirement)
                          ? form.requirement
                          : PRODUCT_OPTIONS[0]
                      }
                      onChange={handleChange}
                      className={`${inputBaseClass} border-slate-200`}
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-material"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Material
                    </label>
                    <select
                      id="contact-material"
                      name="material"
                      value={form.material}
                      onChange={handleChange}
                      className={`${inputBaseClass} border-slate-200`}
                    >
                      {MATERIAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-estimatedQuantity"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Quantity required * (min. 3,000)
                    </label>
                    <input
                      id="contact-estimatedQuantity"
                      name="estimatedQuantity"
                      type="text"
                      value={form.estimatedQuantity}
                      onChange={handleChange}
                      placeholder="e.g. 10,000"
                      className={`${inputBaseClass} ${
                        errors.estimatedQuantity
                          ? 'border-red-500'
                          : 'border-slate-200'
                      }`}
                    />
                    {errors.estimatedQuantity && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.estimatedQuantity}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-drawing"
                      className="block text-xs font-semibold text-[#0F223A] mb-1"
                    >
                      Drawing or photo
                    </label>
                    <label
                      htmlFor="contact-drawing"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 hover:border-[#FF6200] rounded-xl text-slate-500 cursor-pointer flex items-center justify-center gap-2 transition-colors truncate"
                    >
                      <Upload className="w-4 h-4 text-[#FF6200] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {form.drawingFileName || 'Upload PDF, JPG or PNG'}
                      </span>
                      <input
                        id="contact-drawing"
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0F223A] mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={2}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about the part"
                    className={`${inputBaseClass} border-slate-200 resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#FF6200] hover:bg-[#E55800] rounded-xl shadow-[0_6px_18px_rgba(255,98,0,0.28)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F223A]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Send Enquiry
                </button>
              </form>

              {validatedSummary && (
                <div
                  role="status"
                  className="mt-5 p-4 bg-emerald-50 border border-emerald-200 rounded-xl"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#0F223A]">
                        Enquiry Ready to Send
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Send your prepared details directly via email or WhatsApp:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={buildMailtoHref(validatedSummary)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F223A] hover:bg-[#1E3347] rounded-lg transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          Send via Email
                        </a>
                        <a
                          href={buildWhatsAppHref(validatedSummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Send via WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
