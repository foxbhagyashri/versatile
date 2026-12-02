"use client";

import { PhoneCall } from "lucide-react";

const PHONE_NUMBER = "+910000000000";
const WHATSAPP_NUMBER = "910000000000";
const WHATSAPP_MESSAGE =
  "Hi, I would like to enquire about your digital marketing and messaging services.";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-current"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.81 14.08c-.24.68-1.42 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.05-2.52c.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.68.52.24.6.83 2.04.9 2.19.08.15.13.33.03.53s-.15.33-.3.51c-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.41Z" />
    </svg>
  );
}

export default function FloatingContact() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div
      aria-label="Quick contact options"
      className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3 sm:bottom-6 sm:left-6"
    >
      {/* Call button */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        aria-label="Call us now"
        className="group flex items-center gap-2.5 rounded-full border border-white/20 bg-[#001e5e] px-4 py-3 text-white shadow-[0_12px_30px_rgba(0,30,94,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eb0205] hover:shadow-[0_14px_32px_rgba(235,2,5,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eb0205]"
      >
        <PhoneCall size={20} strokeWidth={2} className="shrink-0" />
        <span className="hidden text-[14px] font-bold tracking-wide sm:inline">
          Call Now
        </span>
      </a>

      {/* WhatsApp button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full border border-white/25 bg-[#25D366] px-4 py-3 text-white shadow-[0_12px_30px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e5e]"
      >
        <WhatsAppIcon />
        <span className="hidden text-[14px] font-bold tracking-wide sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
