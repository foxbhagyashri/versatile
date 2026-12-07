import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Filter,
  Mail,
  MapPin,
  Megaphone,
  ShieldCheck,
  Target,
  Wallet,
} from "lucide-react";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";
import EnquiryTriggerButton from "../../_components/EnquiryTriggerButton";
import { serviceCards } from "../../_components/serviceCards";

export const metadata: Metadata = {
  title:
    "PPC Agency in Pune | Google Ads & AdWords Management – Versatile Advertising",
  description:
    "Disciplined PPC agency in Pune for high-intent leads, not wasted clicks. Google Ads setup, keyword intent mapping, negative keyword protection, conversion tracking & ROI visibility.",
  alternates: { canonical: "/services/google-adwords" },
  openGraph: {
    title: "PPC Agency in Pune for High-Intent Leads – Versatile Advertising",
    description:
      "Versatile Advertising helps Pune businesses run Google Ads with clarity, cost control, and measurable lead outcomes.",
    url: "/services/google-adwords",
    type: "website",
  },
};

const coreResponsibilities = [
  "Keyword and search intent analysis",
  "Google Ads / Adwords campaign setup",
  "Budget allocation and bid control",
  "Conversion and lead tracking",
  "Ongoing optimisation and reporting",
];

const failureReasons = [
  "Targeting high-volume but low-buying-intent keywords",
  "No negative keyword strategy",
  "Ads written without lead qualification",
  "Landing pages are not aligned with search intent",
  "No visibility into cost per qualified lead",
];

const worthItConditions = [
  {
    title: "Searches show commercial or decision intent",
    desc: "Keywords are selected based on readiness to enquire or buy, not just search volume.",
    Icon: Target,
  },
  {
    title: "Campaigns are geo-mapped for Pune",
    desc: "Ads are restricted to Pune-based locations to avoid spending leakage outside the service area.",
    Icon: MapPin,
  },
  {
    title: "Budgets are protected with negative keywords",
    desc: "Irrelevant searches are filtered out to prevent unnecessary ad spend.",
    Icon: Filter,
  },
  {
    title: "Conversions are tracked accurately",
    desc: "Every meaningful action is measured, so performance is tied to real lead outcomes, not vanity metrics.",
    Icon: ShieldCheck,
  },
];

const includedServices = [
  {
    num: "01",
    title: "Google Ads & Adwords Campaign Setup",
    text: "Campaigns are structured based on industry behavior, search intent, and location-specific demand in Pune to avoid budget leakage and enhance lead quality.",
  },
  {
    num: "02",
    title: "Keyword Strategy & Intent Mapping",
    text: "We strongly emphasize commercial intent, not volume. Choosing transactional keywords, applying negative keywords, and mapping Pune-specific search behavior so ads appear only when users are ready to act.",
  },
  {
    num: "03",
    title: "Ad Copywriting That Filters Leads",
    text: "Our ads are written in a way that pre-qualifies users, aligns with landing pages, and improves Quality Score, reducing CPC while attracting serious inquiries.",
  },
  {
    num: "04",
    title: "Conversion Tracking & ROI Visibility",
    text: "We execute accurate conversion, call, and lead tracking so cost per lead and ROAS are always clear, which eliminates guesswork from optimization.",
  },
];

const adwordsComparison = [
  {
    aspect: "Status",
    adwords: "Old name (rebranded in 2018)",
    googleAds: "Current platform name",
  },
  {
    aspect: "Scope",
    adwords: "Primarily focused on text-based search ads",
    googleAds:
      "Comprehensive: Includes Search, Display, Video (YouTube), App, and Remarketing",
  },
  {
    aspect: "Usage Today",
    adwords: "A term still commonly used by veterans, but technically outdated",
    googleAds: "The actual, official advertising system name",
  },
];

const pricingFactors = [
  "Industry competition level",
  "Monthly ad spend",
  "Sales cycle length",
  "Reporting and optimisation depth",
];

const ppcTimeline = [
  {
    timeline: "Week 1",
    expect:
      "Campaigns go live, ads start showing, and initial traffic data begins to accumulate.",
  },
  {
    timeline: "Week 2–3",
    expect:
      "Keyword performance, ad copy, and targeting are refined based on real search behavior and early conversion signals.",
  },
  {
    timeline: "Week 3–4",
    expect:
      "Clear patterns emerge around lead quality, cost per enquiry, and which searches are actually driving business value.",
  },
  {
    timeline: "Month 2 and beyond",
    expect:
      "Spend is controlled more tightly, wasted clicks are reduced, and campaign performance stabilizes for consistent results.",
  },
];

const whenToHire = [
  "Ad spend increases, but clarity drops",
  "Leads don’t match business intent",
  "In-house teams lack PPC expertise",
  "ROI accountability is missing",
];

const howToChoose = [
  "Explains strategy clearly",
  "Focuses on lead quality, not volume",
  "Shows the cost per lead transparently",
  "Understands your industry context",
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does a PPC agency in Pune actually do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A PPC agency manages and optimises paid advertising campaigns through keyword and search intent analysis, Google Ads setup, budget and bid control, conversion tracking, and ongoing optimisation to generate qualified leads.",
      },
    },
    {
      "@type": "Question",
      name: "Why do Google Ads campaigns fail for many businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Campaigns fail due to high-volume low-intent keywords, missing negative keyword strategies, unqualified ad copy, misaligned landing pages, and lack of visibility into cost per qualified lead.",
      },
    },
    {
      "@type": "Question",
      name: "Is Google Ads worth it for businesses in Pune?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, when intent is controlled with commercial keywords, Pune geo-mapping, negative keyword protection, and accurate conversion tracking.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between Google Ads and Adwords?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AdWords was the original platform name focused mostly on text search ads before being rebranded to Google Ads in 2018, which covers Search, Display, YouTube Video, App, and Remarketing.",
      },
    },
    {
      "@type": "Question",
      name: "How Long Does PPC Take to Show Results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ads go live in Week 1, targeting and copy are refined in Week 2–3, clear lead-quality patterns emerge in Week 3–4, and spend and ROI stabilize from Month 2 onwards.",
      },
    },
  ],
};

export default function GoogleAdwordsPage() {
  const related = serviceCards
    .filter((s) => s.slug !== "google-adwords")
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header />

      <main>
        {/* Hero + Sticky Sidebar */}
        <section className="px-4 pb-8 pt-8 sm:px-6 lg:px-[72px] lg:pt-12">
          <div className="mx-auto max-w-[1600px]">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-[#eb0205] hover:text-[#001e5e]"
            >
              <ArrowLeft size={18} /> All services
            </Link>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-12">
              <div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px] bg-[#eb0205] text-white shadow-[0_14px_30px_rgba(235,2,5,0.32)]">
                    <Megaphone size={30} strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                    PPC &amp; Google Ads Agency in Pune
                  </span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.8vw,62px)] font-black leading-[1.06] tracking-tight text-[#001e5e]">
                  PPC Agency in Pune for High-Intent Leads, Not Wasted Clicks
                </h1>

                <div className="mt-6 space-y-3 text-[18px] font-medium leading-relaxed text-[#4a5878]">
                  <p className="font-bold text-[#001e5e]">
                    Businesses don&rsquo;t struggle with Google Ads because ads
                    don&rsquo;t run.
                  </p>
                  <p>
                    They struggle because nobody can clearly answer where money
                    is being burned and why leads are not getting converted.
                  </p>
                  <p className="rounded-2xl border border-[#dce4f5] bg-white px-5 py-4 font-bold text-[#001e5e] shadow-sm">
                    That&rsquo;s where a{" "}
                    <span className="text-[#eb0205]">
                      disciplined PPC agency in Pune
                    </span>{" "}
                    becomes essential.
                  </p>
                </div>
              </div>

              {/* Sticky sidebar */}
              <aside className="lg:sticky lg:top-28">
                <div className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)]">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    Google Ads &amp; PPC
                  </p>

                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <Wallet size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Starting at
                        </dt>
                        <dd className="font-display text-[24px] font-bold">
                          From $450 / month
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Clock size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Campaign launch
                        </dt>
                        <dd className="text-[17px] font-bold">
                          3 – 5 days setup
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <EnquiryTriggerButton
                      label="Audit My Google Ads"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#eb0205] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#c90204]"
                    />
                    <a
                      href="mailto:hello@designhub.com"
                      className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[14px] font-bold text-white/90 transition-colors hover:bg-white/10"
                    >
                      <Mail size={16} /> hello@designhub.com
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* What a PPC agency does & Why campaigns fail */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* What it does */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Core Scope
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What does a PPC agency in Pune actually do?
              </h2>
              <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                The role of a PPC agency is to manage and optimise paid
                advertising campaigns to generate qualified leads or sales, not
                just traffic. Core responsibilities performed by PPC agencies
                include:
              </p>

              <ul className="mt-5 space-y-2.5">
                {coreResponsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                This is the foundation of reliable PPC management services in
                Pune.
              </p>
            </article>

            {/* Why campaigns fail */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Common Pitfalls
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Why do Google Ads campaigns fail for many businesses?
              </h2>
              <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                Google Ads campaigns often fail when businesses focus on budget
                and traffic, while ignoring the basics, such as poor account
                structure, irrelevant clicks, unqualified leads, and unclear
                conversion tracking. No amount of platform optimization can fix
                these fundamental issues.
              </p>

              <ul className="mt-4 space-y-2.5">
                {failureReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <AlertTriangle
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {reason}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                A competent PPC company in Pune fixes structure before scaling
                spend.
              </p>
            </article>
          </div>
        </section>

        {/* Is Google Ads worth it */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[36px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              ROI Readiness
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
              Is Google Ads worth it for businesses in Pune?
            </h2>
            <p className="mt-2 text-[17px] font-bold text-[#001e5e]">
              Yes, but only when intent is controlled. Google advertising works
              best in the following conditions:
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {worthItConditions.map(({ title, desc, Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef2fb] text-[#eb0205]">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-[#001e5e]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium leading-relaxed text-[#4a5878]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] px-5 py-3.5 text-[15px] font-bold text-[#001e5e]">
              Without this, ad spend increases but ROI declines.
            </p>
          </div>
        </section>

        {/* What PPC services are included */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px]">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Complete Scope
            </span>
            <h2 className="mt-2 font-display text-[clamp(28px,3.4vw,44px)] font-black leading-tight text-[#001e5e]">
              What PPC services are actually included — and why they matter?
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {includedServices.map((svc) => (
                <article
                  key={svc.num}
                  className="relative overflow-hidden rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 right-3 select-none font-display text-[96px] font-black leading-none text-[#eef2fb]"
                  >
                    {svc.num}
                  </span>
                  <span className="inline-flex rounded-full bg-[#fde8e8] px-3 py-1 text-[12px] font-extrabold text-[#eb0205]">
                    {svc.num}
                  </span>
                  <h3 className="relative mt-4 font-display text-[22px] font-bold text-[#001e5e]">
                    {svc.title}
                  </h3>
                  <p className="relative mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                    {svc.text}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-6 text-[16px] font-bold text-[#001e5e]">
              This is what complete PPC management services in Pune look like.
            </p>
          </div>
        </section>

        {/* Google Ads vs AdWords table */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Platform Clarity
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,40px)] font-black leading-tight text-[#001e5e]">
              What is the difference between Google Ads and Adwords?
            </h2>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#dce4f5]">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#001e5e] text-white">
                    <th className="px-5 py-4 text-[14px] font-extrabold uppercase tracking-wider">
                      Aspect
                    </th>
                    <th className="px-5 py-4 text-[14px] font-extrabold uppercase tracking-wider">
                      AdWords
                    </th>
                    <th className="px-5 py-4 text-[14px] font-extrabold uppercase tracking-wider text-[#fca5a5]">
                      Google Ads
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce4f5] text-[15px]">
                  {adwordsComparison.map((row) => (
                    <tr key={row.aspect} className="bg-white hover:bg-[#f8faff]">
                      <td className="px-5 py-4 font-extrabold text-[#001e5e]">
                        {row.aspect}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#4a5878]">
                        {row.adwords}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#001e5e]">
                        {row.googleAds}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pricing factors + PPC Timeline Table */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Pricing */}
            <article className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Investment
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-white sm:text-[30px]">
                How much do PPC management services in Pune cost?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#b8c7e6]">
                PPC services pricing depends on the following factors:
              </p>

              <ul className="mt-5 space-y-3">
                {pricingFactors.map((factor) => (
                  <li
                    key={factor}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-[15px] font-semibold text-white"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {factor}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[15px] font-semibold text-[#e2eaf8]">
                A reliable PPC company in Pune aligns pricing with ROI
                responsibility, not just ad budgets.
              </p>
            </article>

            {/* Timeline table */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Expectations
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                How Long Does PPC Take to Show Results?
              </h2>
              <p className="mt-2 text-[15px] font-medium text-[#4a5878]">
                PPC starts showing results quickly, but meaningful performance
                and cost control develop over the first few weeks of
                optimisation.
              </p>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-[#dce4f5]">
                <table className="w-full min-w-[460px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#eef2fb] text-[#001e5e]">
                      <th className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider">
                        Timeline
                      </th>
                      <th className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider">
                        What to Expect
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dce4f5] text-[14px]">
                    {ppcTimeline.map((row) => (
                      <tr key={row.timeline} className="bg-white">
                        <td className="whitespace-nowrap px-4 py-3.5 font-extrabold text-[#eb0205]">
                          {row.timeline}
                        </td>
                        <td className="px-4 py-3.5 font-medium leading-relaxed text-[#4a5878]">
                          {row.expect}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>

        {/* When to hire & How to choose */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* When to hire */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Decision Guide
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                When should a business hire a PPC agency instead of managing ads
                internally?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                You should hire a PPC agency in Pune when:
              </p>
              <ul className="mt-4 space-y-2.5">
                {whenToHire.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <AlertTriangle
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            {/* How to choose */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Partner Checklist
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                How do I choose the best PPC company in Pune?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                Check if the agency:
              </p>
              <ul className="mt-4 space-y-2.5">
                {howToChoose.map((trait) => (
                  <li
                    key={trait}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {trait}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                These traits define the best PPC company in Pune.
              </p>
            </article>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1400px] rounded-[36px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-12 text-center text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)] sm:px-12 sm:py-14">
            <h2 className="mx-auto max-w-4xl font-display text-[clamp(26px,3.6vw,46px)] font-black leading-tight text-white">
              Need a PPC Agency in Pune That Focuses on Lead Quality?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[17px] font-medium text-[#c8d5ef]">
              Versatile Advertising helps businesses run Google advertising with
              clarity, cost control, and measurable outcomes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <EnquiryTriggerButton label="Request a Google Ads Audit" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-[17px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                Contact Us <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px]">
            <h2 className="font-display text-[clamp(26px,3vw,38px)] font-black text-[#001e5e]">
              Other services
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map(({ slug, href, title, text, Icon }) => (
                <li key={slug}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                      <Icon size={26} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-5 font-display text-[22px] font-bold text-[#001e5e]">
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                      {text}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-bold text-[#eb0205] group-hover:text-[#001e5e]">
                      Learn more <ArrowUpRight size={17} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
