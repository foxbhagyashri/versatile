import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";
import EnquiryTriggerButton from "../../_components/EnquiryTriggerButton";
import { serviceCards } from "../../_components/serviceCards";

export const metadata: Metadata = {
  title:
    "WhatsApp Marketing Company in Pune | Verified WhatsApp Business API – Versatile Advertising",
  description:
    "Secure, Meta-approved WhatsApp Business API solutions in Pune for automation, broadcast messaging, and customer engagement without number blocking or policy violations.",
  alternates: { canonical: "/services/meta-whatsapp" },
  openGraph: {
    title: "WhatsApp Marketing Company in Pune – Versatile Advertising",
    description:
      "Verified Meta WhatsApp Business API, approved templates, automated chat flows, and analytics across Pune.",
    url: "/services/meta-whatsapp",
    type: "website",
  },
};

const keyAdvantages = [
  {
    title: "Security",
    text: "Your business number won’t get banned (unlike unofficial “bulk” tools).",
  },
  {
    title: "Efficiency",
    text: "With automation, you can handle replies and follow-ups 24/7.",
  },
  {
    title: "Insights",
    text: "You will receive data on delivery and read rates.",
  },
];

const commonUsesPune = [
  {
    title: "Speed",
    text: "You can use this to give instant answers to new enquiries.",
  },
  {
    title: "Reminders",
    text: "You can send automatic alerts for appointments or payments.",
  },
  {
    title: "Updates",
    text: "Real-time shipping or order notifications.",
  },
];

const agencyAdvantages = [
  "Verified WhatsApp Business API approved for Pune-based businesses",
  "Real-time analytics with delivery, read, and click tracking",
  "Automated flows for lead qualification and customer support",
  "Secure, high-delivery infrastructure (no number blocking)",
  "Dedicated account manager for setup and scaling",
];

const workflowSteps = [
  {
    num: "01",
    title: "Verified WhatsApp Business API",
    text: "Appropriate verification ensures your WhatsApp account remains stable in the long term and prevents common issues such as API rejection or number blocking.",
  },
  {
    num: "02",
    title: "Template Creation & Approval",
    text: "Meta-approved templates ensure your campaign messages are delivered without policy violations, rejections, or sudden campaign stoppage.",
  },
  {
    num: "03",
    title: "Audience Segmentation",
    text: "Segmentation prevents irrelevant messaging and helps send the correct message to the right customer, improving engagement and conversion rates.",
  },
  {
    num: "04",
    title: "Campaign Broadcast & Automation",
    text: "API-based delivery ensures messages reach customers instantly, even during high-volume campaigns, without delivery failures.",
  },
  {
    num: "05",
    title: "Performance Tracking",
    text: "Real-time tracking helps to understand which messages work, what doesn’t, and where optimization is needed to improve ROI.",
  },
];

const whoNeedsIt = [
  "Customers message you, but replies are delayed or missed",
  "Email or SMS campaigns are not getting enough responses",
  "Leads need follow-ups, but manual calling is time-consuming",
  "Customers expect instant updates, reminders, or confirmations",
  "Your team spends too much time answering the same questions repeatedly",
];

const industriesInPune = [
  "Education institutes that handle student enquiries and admissions",
  "Restaurants and cloud kitchens managing orders and updates",
  "Real estate developers following up with site-visit leads",
  "Healthcare clinics sending appointment reminders and reports",
  "E-commerce and retail stores updating customers on orders and offers",
  "Gyms, salons, and personal service providers managing bookings",
  "Local businesses in Pune that want to reach nearby customers quickly",
];

const problemComparison = [
  {
    problem: "Customers ignore SMS or emails",
    impact: "Enquiries are missed, and sales opportunities are lost",
    solution:
      "WhatsApp messages are sent through the official API, which has a high open rate, so your message is opened and read.",
  },
  {
    problem: "Replies are handled manually",
    impact: "Customers wait longer for a reply and eventually lose interest",
    solution:
      "Automated replies and chat flows respond instantly, even outside business hours.",
  },
  {
    problem: "Same message sent to everyone",
    impact: "Messages feel irrelevant and burn marketing budget",
    solution:
      "Customers are grouped based on interest and behaviour, so messages feel personalised.",
  },
  {
    problem: "No way to track message performance",
    impact: "You don’t know what’s working or failing",
    solution:
      "Clear reports show analytics of message delivery, reads, and customer responses.",
  },
  {
    problem: "Risk of WhatsApp number blocking",
    impact: "Sudden loss of customer communication",
    solution:
      "Messages are sent through a safe, Meta-approved WhatsApp API platform.",
  },
];

const expectedResults = [
  "Faster customer response time",
  "Higher engagement and message read rates",
  "Better lead conversion",
  "Reduced manual workload",
  "Improved customer satisfaction",
  "Consistent communication across the buyer journey",
];

const puneAreas = [
  "Kothrud",
  "Wakad",
  "Hinjewadi",
  "Kharadi",
  "Baner",
  "Hadapsar",
  "Viman Nagar",
  "Magarpatta",
  "Pimpri-Chinchwad",
  "Camp",
  "Central Pune",
];

const faqs = [
  {
    q: "How effective is WhatsApp marketing for Pune businesses?",
    a: "WhatsApp marketing delivers significantly higher open and response rates compared to SMS or email. It is highly effective for Pune businesses because customers prefer fast, familiar communication on WhatsApp, especially for inquiries, updates, reminders, and promotions.",
  },
  {
    q: "What is the difference between WhatsApp Marketing Service in Pune and WhatsApp Marketing Agency services?",
    a: "A basic service provides only the messaging tool, while a professional WhatsApp marketing agency like Versatile Advertising offers detailed strategy, automation, segmentation, template approvals, analytics, and continuous optimization.",
  },
  {
    q: "Is WhatsApp Business API better than regular WhatsApp marketing?",
    a: "Yes, always. API enables features like bulk messaging, automation, secure delivery, verified business profiles, and multi-agent support. Regular WhatsApp is meant only for personal communication.",
  },
  {
    q: "Are WhatsApp marketing campaigns compliant with Meta policies?",
    a: "Yes. At Versatile Advertising, we ensure all campaigns follow Meta-approved templates, consent guidelines, and user-initiated engagement rules, preventing number blocking.",
  },
  {
    q: "Do you provide the Best WhatsApp Marketing Software in Pune?",
    a: "We provide an enterprise-grade WhatsApp API platform with automation, broadcast tools, CRM integration, and analytics, making it one of the best WhatsApp marketing software options available in Pune.",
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

export default function MetaWhatsappPage() {
  const related = serviceCards
    .filter((s) => s.slug !== "meta-whatsapp")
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
                    <MessageCircle size={30} strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                    Meta-Approved WhatsApp Business API
                  </span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.8vw,62px)] font-black leading-[1.06] tracking-tight text-[#001e5e]">
                  WhatsApp Marketing Company in Pune Offering Verified WhatsApp
                  Business API
                </h1>

                <p className="mt-6 max-w-3xl text-[18px] font-medium leading-relaxed text-[#4a5878] sm:text-[19px]">
                  Secure, Meta-approved WhatsApp API solutions for automation,
                  broadcast messaging, and customer engagement without the risk
                  of number blocking or policy violations.
                </p>
              </div>

              {/* Sticky sidebar */}
              <aside className="lg:sticky lg:top-28">
                <div className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)]">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    Official Meta Cloud API
                  </p>

                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <Wallet size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Starting at
                        </dt>
                        <dd className="font-display text-[24px] font-bold">
                          From $350 / month
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Clock size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          API onboarding
                        </dt>
                        <dd className="text-[17px] font-bold">
                          3 – 7 days setup
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <EnquiryTriggerButton
                      label="Get Verified WhatsApp API"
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

        {/* What is WhatsApp Marketing & Advantages */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[36px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Overview
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
              What is WhatsApp Marketing and Who Is It For?
            </h2>

            <div className="mt-4 rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                What it is
              </p>
              <p className="mt-1.5 text-[16px] font-medium leading-relaxed text-[#001e5e]">
                The official way for businesses to communicate with customers on
                WhatsApp. It utilizes a secure system (API) to send automated,
                approved messages to users who have asked to hear from you.
              </p>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                  <ShieldCheck size={17} className="text-[#eb0205]" />
                  The Key Advantages
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {keyAdvantages.map((adv) => (
                    <div
                      key={adv.title}
                      className="rounded-2xl border border-[#dce4f5] bg-white p-4 shadow-sm"
                    >
                      <p className="font-display text-[18px] font-bold text-[#001e5e]">
                        {adv.title}
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#4a5878]">
                        {adv.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                  <Zap size={17} className="text-[#eb0205]" />
                  Common Uses in Pune
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {commonUsesPune.map((use) => (
                    <div
                      key={use.title}
                      className="rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4"
                    >
                      <p className="font-display text-[18px] font-bold text-[#eb0205]">
                        {use.title}
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#4a5878]">
                        {use.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Versatile Advertising */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[36px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center">
              <div>
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Compliance-First Approach
                </span>
                <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-white">
                  Why Choose Versatile Advertising as Your WhatsApp Marketing
                  Company in Pune?
                </h2>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-[#c8d5ef]">
                  Versatile Advertising follows a compliance-first,
                  performance-driven approach to WhatsApp marketing. Our team
                  manages all tasks, including WhatsApp API onboarding, template
                  approvals, automation logic, and campaign optimization,
                  ensuring businesses avoid common obstacles such as template
                  rejections, low delivery rates, or number blocking.
                </p>
                <p className="mt-3 text-[15px] font-semibold text-[#e2eaf8]">
                  We work with Pune-based service businesses, local brands, and
                  enterprises designed for scalable, measurable customer
                  communication.
                </p>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/10 p-6">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#fca5a5]">
                  Key Advantages
                </p>
                <ul className="mt-4 space-y-3">
                  {agencyAdvantages.map((adv) => (
                    <li
                      key={adv}
                      className="flex items-start gap-2.5 text-[15px] font-semibold text-white"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-[#eb0205]"
                      />
                      {adv}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (5 Steps) */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px]">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              5-Step Process
            </span>
            <h2 className="mt-2 font-display text-[clamp(28px,3.4vw,44px)] font-black leading-tight text-[#001e5e]">
              How Do WhatsApp Marketing Services Work at Versatile Advertising?
            </h2>

            <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {workflowSteps.map((step) => (
                <li
                  key={step.num}
                  className="relative overflow-hidden rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_32px_rgba(0,30,94,0.08)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 right-3 select-none font-display text-[90px] font-black leading-none text-[#eef2fb]"
                  >
                    {step.num}
                  </span>
                  <span className="inline-flex rounded-full bg-[#fde8e8] px-3 py-1 text-[12px] font-extrabold text-[#eb0205]">
                    Step {step.num}
                  </span>
                  <h3 className="relative mt-4 font-display text-[22px] font-bold text-[#001e5e]">
                    {step.title}
                  </h3>
                  <p className="relative mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who Needs It + Businesses Using WhatsApp Marketing */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Who needs it */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Readiness Check
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                Who Needs WhatsApp Business Marketing Services in Pune?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                WhatsApp marketing is beneficial for businesses that deal with
                regular customer enquiries and need to respond quickly. You may
                need WhatsApp Business marketing if:
              </p>
              <ul className="mt-4 space-y-2.5">
                {whoNeedsIt.map((item) => (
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
                If any of these situations sound familiar, WhatsApp marketing
                can simplify daily communication and improve customer
                experience.
              </p>
            </article>

            {/* Industries */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2">
                <Building2 size={18} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Industries in Pune
                </span>
              </div>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                What Are The Different Businesses That Commonly Use WhatsApp
                Marketing?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                We work with Pune-based businesses across multiple industries,
                including:
              </p>
              <ul className="mt-4 space-y-2.5">
                {industriesInPune.map((ind) => (
                  <li
                    key={ind}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {ind}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Problems Comparison Table */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Problem → Solution
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,40px)] font-black leading-tight text-[#001e5e]">
              What Problems Do Businesses Face Without WhatsApp Marketing? (And
              How Versatile Advertising Solves Them)
            </h2>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#dce4f5]">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#001e5e] text-white">
                    <th className="px-5 py-4 text-[13px] font-extrabold uppercase tracking-wider">
                      Business Problem
                    </th>
                    <th className="px-5 py-4 text-[13px] font-extrabold uppercase tracking-wider">
                      What Does This Mean for Your Business
                    </th>
                    <th className="px-5 py-4 text-[13px] font-extrabold uppercase tracking-wider text-[#fca5a5]">
                      How Versatile Advertising Helps
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce4f5] text-[14px]">
                  {problemComparison.map((row) => (
                    <tr key={row.problem} className="bg-white hover:bg-[#f8faff]">
                      <td className="px-5 py-4 font-extrabold text-[#001e5e]">
                        {row.problem}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#4a5878]">
                        {row.impact}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#001e5e]">
                        {row.solution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Expected Outcomes & Pune Service Areas */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Outcomes */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Expected Results
                </span>
              </div>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                What Outcomes Can You Expect from Versatile Advertising&rsquo;s
                WhatsApp Marketing Services?
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {expectedResults.map((res) => (
                  <li
                    key={res}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#dce4f5] bg-[#f8faff] px-4 py-3 text-[14px] font-bold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#eb0205]"
                    />
                    {res}
                  </li>
                ))}
              </ul>
            </article>

            {/* Pune Service Areas */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Pune Coverage
                </span>
              </div>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                Do You Provide WhatsApp Marketing Services Across Pune?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                Yes. Versatile Advertising works with businesses across all
                major areas of Pune, including:
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {puneAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-[#dce4f5] bg-[#eef2fb] px-4 py-2 text-[14px] font-bold text-[#001e5e]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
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
              <h2 className="mt-4 font-display text-[clamp(28px,3.8vw,42px)] font-black leading-tight text-[#001e5e]">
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

        {/* Closing CTA */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1400px] rounded-[36px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-12 text-center text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)] sm:px-12 sm:py-14">
            <h2 className="mx-auto max-w-4xl font-display text-[clamp(26px,3.6vw,46px)] font-black leading-tight text-white">
              Ready to Start Your WhatsApp Marketing in Pune?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-[17px] font-medium leading-relaxed text-[#c8d5ef]">
              If you want your business to communicate faster, convert better,
              and scale customer engagement without manual effort, Versatile
              Advertising provides the right blend of technology, strategy, and
              automation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <EnquiryTriggerButton label="Start WhatsApp Marketing" />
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
