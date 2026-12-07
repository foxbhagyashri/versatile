import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  MapPin,
  Plus,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";
import EnquiryTriggerButton from "../../_components/EnquiryTriggerButton";
import { serviceCards } from "../../_components/serviceCards";

export const metadata: Metadata = {
  title:
    "RCS Messaging Services in Pune | Smart RCS Business Messaging – Versatile Advertising",
  description:
    "Smart RCS messaging solutions for businesses in Pune & PCMC. Verified sender branding, rich media carousels, interactive buttons, bulk RCS campaigns & analytics.",
  alternates: { canonical: "/services/rcs-sms" },
  openGraph: {
    title: "Smart RCS Messaging Solutions in Pune – Versatile Advertising",
    description:
      "Deliver rich, interactive, verified RCS business messaging campaigns in Pune with 5–10x higher CTR.",
    url: "/services/rcs-sms",
    type: "website",
  },
};

const rcsKeyFeatures = [
  "Rich media (images, videos, carousels)",
  "Verified business messaging profiles",
  "Interactive buttons (Call, Visit, Buy)",
  "Real-time conversation experience",
];

const marketShifts = [
  "SMS is increasingly ignored",
  "Customers expect visual and interactive content",
  "Trust in unknown senders is declining",
];

const strategicAdvantages = [
  "Builds credibility through verified sender identity",
  "Improves message visibility with rich formats",
  "Enables instant customer interaction",
];

const industryUseCases = [
  { industry: "E-commerce", useCase: "Product promotions and order updates" },
  { industry: "Retail", useCase: "Campaign announcements and offers" },
  { industry: "Real estate", useCase: "Property showcases with visuals" },
  { industry: "Education", useCase: "Admission updates and alerts" },
  { industry: "Healthcare", useCase: "Appointment reminders" },
  { industry: "Service businesses", useCase: "Bookings and confirmations" },
];

const campaignBenefits = [
  "Personalized messaging at scale",
  "Visual storytelling instead of plain text",
  "Interactive customer journeys",
];

const expectedOutcomes = [
  "5–10x higher click-through rates",
  "Increased customer interaction rates",
  "Better campaign attribution",
  "Higher conversion efficiency",
];

const smsVsRcs = [
  { capability: "Content", sms: "Text only", rcs: "Rich media" },
  { capability: "Branding", sms: "Not available", rcs: "Verified sender" },
  { capability: "Interaction", sms: "One-way", rcs: "Two-way" },
  { capability: "Engagement Model", sms: "Passive", rcs: "Interactive" },
  { capability: "Analytics", sms: "Limited", rcs: "Advanced" },
];

const implementationProcess = [
  "Business verification for trusted messaging",
  "Branded sender profile setup",
  "Interactive message design",
  "Campaign planning and segmentation",
  "Bulk campaign execution",
  "Performance tracking and optimization",
];

const operationalChallenges = [
  "Inability to track message-level performance",
  "Lack of structured customer journeys",
  "No integration between messaging and conversions",
  "Poor visibility into campaign ROI",
];

const technicalAdvantages = [
  "Real-time delivery and engagement tracking",
  "Structured interaction flows (buttons, actions)",
  "Integration-ready messaging ecosystem",
  "Data-driven campaign optimization",
];

const adoptionDrivers = [
  "High smartphone usage",
  "Demand for premium communication",
  "Need for better engagement channels",
  "Competitive local markets",
];

const whyVersatileRcs = [
  "End-to-end RCS campaign execution",
  "Verified business messaging setup",
  "Scalable bulk messaging infrastructure",
  "Strategic campaign planning",
  "Advanced analytics and reporting",
];

const faqs = [
  {
    q: "What is the cost of RCS messaging?",
    a: "The cost depends on campaign volume, features, and complexity. While higher than SMS, RCS delivers better engagement and ROI through interactive communication.",
  },
  {
    q: "Is RCS cheaper than SMS?",
    a: "RCS is more expensive per message, but its higher click-through and conversion rates make it more cost-effective overall.",
  },
  {
    q: "Which carriers support RCS in India?",
    a: "Jio, Airtel, and Vodafone Idea support RCS messaging, ensuring wide coverage across users.",
  },
  {
    q: "Does Jio support RCS messaging?",
    a: "Yes, Jio supports RCS messaging and plays a major role in expanding its adoption across urban markets like Pune.",
  },
  {
    q: "Which is better, RCS or WhatsApp?",
    a: "RCS works directly in the default messaging app, while WhatsApp requires installation. RCS is better for broader reach and branded messaging.",
  },
  {
    q: "What are the disadvantages of RCS?",
    a: "RCS requires internet connectivity and supported devices, but its advantages in engagement and branding outweigh these limitations.",
  },
  {
    q: "Who provides RCS messaging services in India?",
    a: "RCS messaging services are provided by authorized partners and agencies like Versatile Advertising that manage verification, campaign execution, and optimization.",
  },
  {
    q: "Which SMS apps support RCS?",
    a: "RCS is supported by default messaging apps such as Google Messages on Android devices, enabling businesses to reach users without additional app downloads.",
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

export default function RcsSmsPage() {
  const related = serviceCards
    .filter((s) => s.slug !== "rcs-sms")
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
                    <Smartphone size={30} strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                    RCS Service Provider in Pune
                  </span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.8vw,62px)] font-black leading-[1.06] tracking-tight text-[#001e5e]">
                  Smart RCS Messaging Solutions for Businesses in Pune
                </h1>

                <div className="mt-6 space-y-3 text-[18px] font-medium leading-relaxed text-[#4a5878]">
                  <p className="font-bold text-[#001e5e]">
                    Modern customer communication is no longer about sending
                    messages; it&rsquo;s about creating interactive, trusted,
                    and conversion-driven experiences.
                  </p>
                  <p>
                    RCS messaging services in Pune enable businesses to deliver
                    rich communication using images, videos, and actionable
                    buttons, transforming how brands interact with customers.
                  </p>
                  <p className="rounded-2xl border border-[#dce4f5] bg-white px-5 py-4 font-bold text-[#001e5e] shadow-sm">
                    As a reliable RCS message service provider in Pune,{" "}
                    <span className="text-[#eb0205]">
                      Versatile Advertising
                    </span>{" "}
                    helps businesses implement messaging strategies that drive
                    measurable business outcomes.
                  </p>
                </div>
              </div>

              {/* Sticky sidebar */}
              <aside className="lg:sticky lg:top-28">
                <div className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)]">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    Google RCS Business Messaging
                  </p>

                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <Wallet size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Starting at
                        </dt>
                        <dd className="font-display text-[24px] font-bold">
                          From $300 / month
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Clock size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Verification &amp; setup
                        </dt>
                        <dd className="text-[17px] font-bold">
                          3 – 5 days setup
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <EnquiryTriggerButton
                      label="Start RCS Campaigns"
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

        {/* What is RCS & Why Pune Businesses Need It */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* What is RCS */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Protocol Overview
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What is RCS Messaging and How Does It Work?
              </h2>
              <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                RCS (Rich Communication Services) is an advanced rich
                communication messaging protocol that enables businesses to send
                interactive customer messaging directly within mobile messaging
                apps.
              </p>

              <p className="mt-5 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                Key Features of RCS Business Messaging
              </p>
              <ul className="mt-3 space-y-2.5">
                {rcsKeyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-2xl bg-[#f5f8ff] px-4 py-3 text-[15px] font-bold text-[#001e5e]">
                This transforms traditional SMS into branded messaging campaigns
                that feel like app-based interactions.
              </p>
            </article>

            {/* Why Pune Businesses Need RCS */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Market Demand
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Why Businesses Need RCS Messaging Services in Pune
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                Businesses are moving toward RCS messaging services due to a
                major shift in customer behavior.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                    Market Shift
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[14px] font-semibold text-[#001e5e]">
                    {marketShifts.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <AlertTriangle
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                    Strategic Advantage of RCS
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[14px] font-semibold text-[#001e5e]">
                    {strategicAdvantages.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <BadgeCheck
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-5 flex items-start gap-2 text-[14px] font-bold text-[#001e5e]">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#eb0205]" />
                This trend is especially strong in Hinjewadi, Baner, Wakad,
                Kharadi, and Pimpri-Chinchwad, where digital-first businesses
                dominate.
              </p>
            </article>
          </div>
        </section>

        {/* Industry Use Cases & SME */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[36px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Industry Use Cases
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
              Who Should Use RCS Business Messaging?
            </h2>
            <p className="mt-2 text-[16px] font-medium text-[#4a5878]">
              RCS business messaging in Pune is designed for businesses that
              rely on consistent and high-impact customer communication.
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industryUseCases.map((item) => (
                <li
                  key={item.industry}
                  className="rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-5"
                >
                  <span className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#eb0205]">
                    <Building2 size={15} />
                    {item.industry}
                  </span>
                  <p className="mt-2 text-[16px] font-bold text-[#001e5e]">
                    {item.useCase}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-[#001e5e] p-6 text-white">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#fca5a5]">
                RCS Business Messaging for SME
              </p>
              <p className="mt-2 text-[16px] font-medium leading-relaxed text-[#e2eaf8]">
                RCS business messaging for SME enables smaller businesses to
                deliver enterprise-level communication experiences, helping them
                compete with larger brands without heavy infrastructure
                investment.
              </p>
            </div>
          </div>
        </section>

        {/* Bulk RCS Performance & SMS vs RCS Table */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Bulk Messaging Performance */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2.5">
                <TrendingUp size={20} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Campaign Performance
                </span>
              </div>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                How RCS Bulk Messaging Improves Campaign Performance?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                RCS bulk messaging allows businesses to run high-volume
                campaigns while maintaining personalization and engagement.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                    Campaign Benefits
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[14px] font-semibold text-[#4a5878]">
                    {campaignBenefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Sparkles
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                    Expected Business Outcomes
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[14px] font-bold text-[#001e5e]">
                    {expectedOutcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* SMS vs RCS table */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Comparison
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What Makes RCS Messaging Better Than SMS Marketing?
              </h2>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-[#dce4f5]">
                <table className="w-full min-w-[440px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#001e5e] text-white">
                      <th className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider">
                        Capability
                      </th>
                      <th className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider">
                        SMS
                      </th>
                      <th className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider text-[#fca5a5]">
                        RCS Messaging
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#dce4f5] text-[14px]">
                    {smsVsRcs.map((row) => (
                      <tr key={row.capability} className="bg-white">
                        <td className="px-4 py-3 font-extrabold text-[#001e5e]">
                          {row.capability}
                        </td>
                        <td className="px-4 py-3 font-medium text-[#4a5878]">
                          {row.sms}
                        </td>
                        <td className="px-4 py-3 font-bold text-[#eb0205]">
                          {row.rcs}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-[14px] font-bold text-[#001e5e]">
                RCS shifts communication from notification-based messaging →
                engagement-driven communication.
              </p>
            </article>
          </div>
        </section>

        {/* Implementation Process & Problems Solved */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Implementation Process */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2.5">
                <Layers size={20} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  6-Step Execution
                </span>
              </div>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                How RCS Messaging Services in Pune Work at Versatile Advertising
              </h2>
              <p className="mt-2 text-[15px] font-medium text-[#4a5878]">
                Our RCS messaging services in Pune follow a structured approach
                aligned with business goals.
              </p>

              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {implementationProcess.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-4"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eb0205] text-[12px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span className="text-[14px] font-bold text-[#001e5e]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                We operate as a complete RCS marketing platform partner, not
                just a messaging provider.
              </p>
            </article>

            {/* Operational Challenges vs Technical Advantages */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Execution-Level Impact
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What Business Problems Does RCS Messaging Solve?
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                    Operational Challenges Solved
                  </p>
                  <ul className="mt-3 space-y-2 text-[14px] font-semibold text-[#001e5e]">
                    {operationalChallenges.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <AlertTriangle
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                    Technical Advantages of RCS
                  </p>
                  <ul className="mt-3 space-y-2 text-[14px] font-semibold text-[#001e5e]">
                    {technicalAdvantages.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#eb0205]"
                        />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Pune Adoption & Why Versatile Advertising */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Pune & PCMC Adoption */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Pune &amp; PCMC Growth
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Why Businesses in Pune &amp; PCMC Are Adopting RCS Messaging
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                The growth of RCS business messaging in Pune is driven by
                increasing competition and digital adoption.
              </p>

              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {adoptionDrivers.map((driver) => (
                  <li
                    key={driver}
                    className="flex items-center gap-2 rounded-xl border border-[#dce4f5] bg-[#f8faff] px-4 py-3 text-[14px] font-bold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#eb0205]"
                    />
                    {driver}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                  High Adoption Areas
                </p>
                <p className="mt-1.5 text-[15px] font-semibold text-[#001e5e]">
                  Businesses in Wakad, Moshi, Chinchwad, Hadapsar, and Viman
                  Nagar are rapidly adopting RCS to improve customer
                  communication quality.
                </p>
              </div>
            </article>

            {/* Why Choose Versatile Advertising */}
            <article className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Best RCS Provider in Pune
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-white sm:text-[30px]">
                Why Choose Versatile Advertising – Best RCS Message Provider in
                Pune
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#b8c7e6]">
                As a Google RCS business messaging service provider in Pune,
                Versatile Advertising offers:
              </p>

              <ul className="mt-5 space-y-2.5">
                {whyVersatileRcs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-[15px] font-semibold text-white"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[15px] font-semibold text-[#e2eaf8]">
                We position RCS as a business growth channel, not just a
                messaging tool.
              </p>
            </article>
          </div>
        </section>

        {/* FAQs */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                FAQ
              </span>
              <h2 className="mt-4 font-display text-[clamp(28px,3.8vw,48px)] font-black leading-tight text-[#001e5e]">
                Frequently Asked Questions (FAQs)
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

        {/* Closing CTA */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1400px] rounded-[36px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-12 text-center text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)] sm:px-12 sm:py-14">
            <h2 className="mx-auto max-w-4xl font-display text-[clamp(26px,3.6vw,46px)] font-black leading-tight text-white">
              Start Smarter Customer Communication Today
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-[17px] font-medium leading-relaxed text-[#c8d5ef]">
              If your messaging strategy is still dependent on traditional SMS,
              you are missing out on engagement opportunities. With RCS
              messaging services in Pune, your business can deliver interactive,
              high-trust, and performance-driven communication experiences that
              convert.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <EnquiryTriggerButton label="Launch RCS Messaging" />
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
