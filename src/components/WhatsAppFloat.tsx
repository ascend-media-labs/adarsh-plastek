import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function WhatsAppFloat() {
  const whatsappHref = `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello ADARSH PLASTEK, I would like to enquire about plastic injection moulding.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* Call Floating Button */}
      <a
        href={`tel:${COMPANY_INFO.contact.phoneHref}`}
        aria-label="Call ADARSH PLASTEK"
        title="Call ADARSH PLASTEK"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#FF6200] hover:bg-[#E55800] text-white shadow-lg flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142331]"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ADARSH PLASTEK on WhatsApp"
        title="Chat on WhatsApp"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-lg flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142331]"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current"
          fillRule="evenodd"
          clipRule="evenodd"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.56 29.44l6.923-1.816a13.28 13.28 0 0 0 6.52 1.712h.006c7.363 0 13.336-5.973 13.336-13.336 0-3.562-1.387-6.91-3.905-9.429A13.248 13.248 0 0 0 16.004 2.667zm7.808 18.88c-.328.923-1.912 1.765-2.648 1.872-.68.101-1.541.144-2.488-.157-.573-.182-1.309-.425-2.253-.832-3.963-1.712-6.55-5.702-6.747-5.965-.197-.264-1.613-2.144-1.613-4.091s1.021-2.904 1.384-3.3c.363-.397.792-.496 1.056-.496.264 0 .528.003.757.013.243.011.568-.093.888.677.328.792 1.117 2.728 1.216 2.925.099.197.165.427.032.691-.133.264-.199.427-.397.659-.197.232-.416.517-.595.693-.197.197-.403.411-.173.805.232.395 1.027 1.693 2.205 2.744 1.515 1.352 2.792 1.771 3.187 1.968.395.197.624.165.856-.099.232-.264.987-1.152 1.251-1.549.264-.395.528-.331.888-.197.363.133 2.299 1.085 2.693 1.283.395.197.659.296.757.461.099.165.099.957-.229 1.88z" />
        </svg>
      </a>
    </div>
  );
}
