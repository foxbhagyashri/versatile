import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import PageShell from "../_components/PageShell";
import { serviceCards } from "../_components/serviceCards";

export const metadata: Metadata = {
  title: "Services – DesignHub",
  description:
    "Social Media Marketing, Search Engine Optimization, Google Adwords, PPC Management, Bulk SMS, RCS SMS and Meta WhatsApp solutions.",
  alternates: { canonical: "/services" },
};

const steps = [
  { title: "Audit", text: "We review your current reach, audience and conversion goals." },
  { title: "Strategy", text: "Channel mix, ad creatives, keywords and messaging templates." },
  { title: "Launch", text: "Verified campaign setup, tracking pixels and live rollout." },
  { title: "Optimize", text: "Continuous A/B testing, reporting and ROI scaling." },
];

const faqs = [
  {
    q: "How quickly can campaigns or messaging routes go live?",
    a: "Bulk SMS routes can go live in 24 to 48 hours after DLT approval. Google Adwords, PPC, RCS SMS and Meta WhatsApp typically launch within 3 to 7 days.",
  },
  {
    q: "Do you handle DLT and Meta Business verification?",
    a: "Yes. We assist with DLT sender/template registration for SMS as well as Meta Business verification and template approvals for WhatsApp and RCS.",
  },
  {
    q: "Can we combine SEO, PPC and messaging together?",
    a: "Yes. Many clients pair Google Adwords and SEO for lead generation with Meta WhatsApp or RCS SMS for instant follow-ups and higher conversions.",
  },
  {
    q: "How do you report campaign performance?",
    a: "You receive clear reports covering impressions, clicks, cost per lead, delivery rates and conversions.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell
      badge="Services"
      title="Performance marketing & business messaging built to convert"
      subtitle="From Social Media Marketing, SEO and Google Adwords to Bulk SMS, RCS SMS and Meta WhatsApp automation."
    >
      {/* Services grid */}
      <section id="services" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <ul className="mx-auto grid max-w-[1800px] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceCards.map(({ slug, href, title, text, Icon, points }, i) => (
            <li key={slug}>
              <Link
                href={href}
                className="group relative block h-full overflow-hidden rounded-[36px] border border-[#dce4f5] bg-white p-8 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-[#eb0205]/40 hover:shadow-[0_28px_70px_rgba(0,30,94,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eb0205] sm:p-10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[150px] font-black leading-none text-[#eef2fb] transition-colors duration-300 group-hover:text-[#fde8e8]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="relative grid h-20 w-20 place-items-center rounded-[22px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#eb0205] group-hover:text-white group-hover:shadow-[0_14px_30px_rgba(235,2,5,0.35)]">
                  <Icon size={34} strokeWidth={1.5} />
                </span>

                <h2 className="relative mt-10 font-display text-[28px] font-bold leading-tight text-[#001e5e]">
                  {title}
                </h2>
                <p className="relative mt-3 text-[17px] font-medium leading-relaxed text-[#4a5878]">
                  {text}
                </p>

                <ul className="relative mt-6 space-y-2.5">
                  {points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-3 text-[15px] font-semibold text-[#001e5e]"
                    >
                      <Check size={17} className="shrink-0 text-[#eb0205]" />
                      {p}
                    </li>
                  ))}
                </ul>

                <span className="relative mt-8 inline-flex items-center gap-1.5 text-[15px] font-bold text-[#eb0205] group-hover:text-[#001e5e]">
                  Learn more <ArrowUpRight size={17} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/80 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
              How we work
            </span>
            <h2 className="mt-6 font-display text-[clamp(36px,4.8vw,72px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
              A simple, clear process
            </h2>
          </div>

          <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-[32px] border border-[#dce4f5] bg-white/90 p-8 shadow-[0_8px_30px_rgba(0,30,94,0.06)]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#eb0205] text-[16px] font-extrabold text-white shadow-[0_8px_20px_rgba(235,2,5,0.3)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-[26px] font-bold text-[#001e5e]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-[clamp(32px,4vw,56px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
            Frequently asked questions
          </h2>

          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-[28px] border border-[#dce4f5] bg-white px-7 py-5 shadow-[0_8px_30px_rgba(0,30,94,0.08)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold text-[#001e5e] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    size={22}
                    className="shrink-0 text-[#eb0205] transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-[1300px] rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-16 text-center shadow-[0_30px_80px_rgba(0,30,94,0.32)] sm:px-12 sm:py-20">
          <h2 className="text-[clamp(30px,4vw,56px)] font-extrabold leading-tight tracking-tight text-white">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-[#c8d5ef]">
            Tell us what you&rsquo;re building and we&rsquo;ll get back to you within one business day.
          </p>
          <Link
            href="/pricing"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            Get started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}