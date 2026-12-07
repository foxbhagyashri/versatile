import Link from "next/link";
import { ArrowRight, Globe2, Plus } from "lucide-react";
import EnquiryTriggerButton from "./EnquiryTriggerButton";

const faqs = [
  {
    q: "Q1. What makes Versatile Advertising the best digital marketing company in Pune?",
    a: "Because we don’t outsource your growth, everything is done in-house by experts in SEO, Ads, and Design who understand the Pune market.",
  },
  {
    q: "Q2. How long does it take to see results?",
    a: "Most local businesses see noticeable improvement within 30–45 days of campaign launch, depending on ad spend and competition.",
  },
  {
    q: "Q3. Do you work only with Pune businesses?",
    a: "We serve clients across India but specialize in the PCMC–Pune market.",
  },
  {
    q: "Q4. Why hire a local digital marketing agency in PCMC?",
    a: "Local agencies like ours understand the Pune market — where to advertise, which keywords convert, and what drives actual business outcomes.",
  },
  {
    q: "Q5. How much does digital marketing cost in Pune?",
    a: "The cost isn’t the same for everyone. It depends on your business type and what results you want. We create custom plans that fit your budget — no unnecessary extras. Instead of just talking about price, we focus on what really matters: real leads and measurable ROI.",
  },
  {
    q: "Q6. What are the types of digital marketing?",
    a: "There are seven main types of digital marketing — SEO, PPC, Social Media Marketing, Content Marketing, Email Marketing, Affiliate Marketing, and Influencer Marketing. At Versatile Advertising, we don’t use all of them just for the sake of it. We study your business, your customers, and the Pune/PCMC market, and then choose only the strategies that will actually help you grow.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function LocalFaqCta() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Local Focus */}
      <section id="local-focus" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px] overflow-hidden rounded-[36px] border border-[#dce4f5] bg-white p-8 shadow-[0_14px_45px_rgba(0,30,94,0.08)] sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4f5] bg-[#eef2fb] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                <Globe2 size={15} className="text-[#eb0205]" />
                Local Focus • Nigdi • Akurdi • Pimpri
              </span>
              <h2 className="mt-4 font-display text-[clamp(28px,3.6vw,48px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
                Digital Marketing Company in PCMC &amp; Pune That Cares About Results
              </h2>
              <p className="mt-4 max-w-4xl text-[17px] font-medium leading-relaxed text-[#4a5878]">
                Whether you&rsquo;re a cafe in Nigdi, a store in Akurdi, or a clinic in Pimpri,{" "}
                <strong className="font-bold text-[#001e5e]">Versatile Advertising</strong> helps
                you appear where people are searching — on Google, Maps, and Social Media. We
                combine local SEO, social media marketing, and paid ads to make sure your business
                gets noticed first.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#001e5e] px-7 py-4 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(0,30,94,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#082c7a]"
              >
                View All Services <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
              FAQ
            </span>
            <h2 className="mt-4 font-display text-[clamp(30px,4vw,46px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-[26px] border border-[#dce4f5] bg-white px-7 py-5 shadow-[0_8px_28px_rgba(0,30,94,0.07)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-[#001e5e] sm:text-[18px] [&::-webkit-details-marker]:hidden">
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

      {/* Final CTA */}
      <section className="px-4 pb-12 pt-6 sm:px-6 lg:px-[72px]">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-14 text-center shadow-[0_30px_80px_rgba(0,30,94,0.32)] sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#eb0205]/25 blur-3xl"
          />
          <h2 className="relative font-display text-[clamp(30px,4.2vw,56px)] font-black leading-tight tracking-tight text-white">
            Work with the Best Digital Marketing Company in Pune Today
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[20px] font-bold text-[#fca5a5]">
            Stop guessing. Start growing.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <EnquiryTriggerButton label="Get Free Enquiry" />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-[17px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
