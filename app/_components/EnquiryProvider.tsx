"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, MessageSquareText, Send, Sparkles, X } from "lucide-react";
import { serviceCards } from "./serviceCards";

type EnquiryContextValue = {
  openEnquiry: () => void;
  closeEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used inside EnquiryProvider");
  }
  return ctx;
}

const fieldClass =
  "w-full rounded-2xl border border-[#dce4f5] bg-white px-2 py-2 text-[15px] font-medium text-[#001e5e] outline-none transition placeholder:text-[#8a99b8] focus:border-[#eb0205] focus:ring-4 focus:ring-[#eb0205]/15";

export default function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const openEnquiry = useCallback(() => {
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeEnquiry]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}

      {/* Sticky right-side Enquiry button */}
      <button
        type="button"
        onClick={openEnquiry}
        aria-label="Open quick enquiry form"
        className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-l-[22px] border border-r-0 border-white/20 bg-[#eb0205] px-3 py-4 text-white shadow-[0_14px_38px_rgba(235,2,5,0.35)] transition-all duration-200 hover:bg-[#c90204] hover:pr-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001e5e] sm:px-3.5 sm:py-5"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#001e5e] ring-4 ring-white/40" />
        <MessageSquareText size={18} className="text-white" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-[12px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[13px]">
          Enquiry Now
        </span>
      </button>

      {/* Popup Enquiry Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={closeEnquiry}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#001e5e]/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[32px] border border-[#dce4f5] bg-[#f8faff] shadow-[0_32px_90px_rgba(0,30,94,0.38)]"
          >
            {/* Modal header */}
            <div className="relative overflow-hidden bg-[#001e5e] px-6 py-6 text-white sm:px-8 sm:py-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#eb0205]/25 blur-2xl"
              />
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry form"
                className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#eb0205]"
              >
                <X size={20} />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eb0205]/40 bg-[#eb0205]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
                <Sparkles size={13} className="text-[#eb0205]" />
                Quick Enquiry
              </span>
              <h2
                id="enquiry-modal-title"
                className="mt-3 pr-10 font-display text-[25px] font-black leading-tight text-white sm:text-[30px]"
              >
                Tell us about your project
              </h2>
              <p className="mt-1.5 text-[15px] font-medium text-[#b8c7e6]">
                Share a few details and we&rsquo;ll get back to you within one business day.
              </p>
            </div>

            {/* Modal body */}
            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="grid place-items-center py-6 text-center">
                  <CheckCircle2 size={54} className="text-[#eb0205]" />
                  <h3 className="mt-5 font-display text-[28px] font-bold text-[#001e5e]">
                    Enquiry received!
                  </h3>
                  <p className="mt-2 max-w-sm text-[16px] font-medium text-[#4a5878]">
                    Thanks for reaching out. Our team will respond within one business day.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-[#dce4f5] bg-white px-6 py-3 text-[14px] font-bold text-[#001e5e] transition hover:bg-[#eef2fb]"
                    >
                      Send another
                    </button>
                    <button
                      type="button"
                      onClick={closeEnquiry}
                      className="rounded-full bg-[#001e5e] px-6 py-3 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#072a7a]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]"
                      >
                        Full name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        required
                        minLength={2}
                        placeholder="Jane Doe"
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]"
                      >
                        Email
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@example.com"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]"
                      >
                        Phone (optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 94044 29155"
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]"
                      >
                        Service
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        defaultValue={serviceCards[0].title}
                        className={fieldClass}
                      >
                        {serviceCards.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Custom Project">Custom Project</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]"
                    >
                      Project details
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      required
                      minLength={10}
                      rows={4}
                      placeholder="Tell us about your timeline, goals, or questions..."
                      className={`${fieldClass} resize-y`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={closeEnquiry}
                      className="rounded-full border border-[#dce4f5] bg-white px-6 py-3 text-[15px] font-bold text-[#001e5e] transition hover:bg-[#eef2fb]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-7 py-3 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
                    >
                      Submit enquiry <Send size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
