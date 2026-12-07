import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Wallet,
} from "lucide-react";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";
import EnquiryTriggerButton from "../../_components/EnquiryTriggerButton";
import { serviceCards } from "../../_components/serviceCards";

export const metadata: Metadata = {
  title:
    "SEO Agency in Pune for 2025 | AI Search, AEO & Local GEO – Versatile Advertising",
  description:
    "Versatile Advertising is an SEO agency in Pune aligned with how Google works in 2025 — AI-driven search, AEO (Answer Engine Optimisation), local GEO signals, affordable & e-commerce SEO.",
  alternates: { canonical: "/services/search-engine-optimization" },
  openGraph: {
    title: "SEO Agency in Pune for 2025 – Versatile Advertising",
    description:
      "Modern SEO built for AI summaries, Answer Engine Optimisation, and local Pune search behaviour.",
    url: "/services/search-engine-optimization",
    type: "website",
  },
};

const seoShifts2025 = [
  "Google often answers queries directly using AI summaries or featured snippets.",
  "Users make decisions without visiting multiple websites.",
  "Local searches are judged by behaviour, not just keywords.",
];

const ownerSymptoms = [
  "“Our rankings are fine, but clicks dropped.”",
  "“Traffic is unstable, though we are conducting SEO services.”",
  "“Leads don’t match visibility anymore.”",
];

const aiSearchPoints = [
  "Google summarises content instead of listing ten links",
  "Only structured, experience-backed content gets referenced",
  "Brands that sound credible get visibility even without the top ranking",
];

const aiSeoRequirements = [
  "Clearly explain what you do and who it’s for",
  "Answer real questions, not just target keywords",
  "Sound human, confident, and experienced",
];

const aeoQuestions = [
  "Is SEO still worth the money?",
  "Why didn’t my last SEO agency deliver the expected outcome?",
  "How do I know this won’t fail again?",
  "How should I track SEO results?",
];

const aeoFocus = [
  "People Also Ask–style questions",
  "Clear, direct answers",
  "Content that resolves hesitation, not just explains SEO",
];

const geoSignals = [
  "How well do you know local customer behaviour",
  "Whether users engage with your business locally",
  "If your content reflects real, location-based intent",
];

const geoOptimisations = [
  "Area-level searches, not generic city terms",
  "Google Business Profile actions that lead to calls and visits",
  "Local trust signals that influence real decisions",
];

const implementationFocus = [
  "Aligning keywords with buying and enquiry intent",
  "Structuring content for AI summaries and featured answers",
  "Fixing technical issues that silently block visibility",
  "Strengthening local SEO signals beyond basic listings",
  "Measuring success through leads, not just rankings",
];

const affordableFeatures = [
  "Clear priorities",
  "No unwanted monthly activity",
  "Predictable progress understood through structured reporting",
];

const ecommerceFeatures = [
  "Category pages that attract buyers, not browsers",
  "Product pages optimised for AI and rich results",
  "Solving duplication and indexing issues",
  "Supporting conversions, not just traffic charts",
];

const faqs = [
  {
    q: "Is hiring an SEO agency in Pune still worth it in 2025?",
    a: "Yes, when SEO adapts to new algorithmic changes, such as AI-driven search and real user intent. SEO today works best when it focuses on clarity, trust, and decision-stage visibility, not just rankings.",
  },
  {
    q: "Why do many businesses switch SEO companies in Pune?",
    a: "Most switches happen due to confusion, not results, and a lack of conceptual clarity. Businesses leave when SEO feels vague, reports don’t connect to leads, and expectations are never clearly set.",
  },
  {
    q: "How long does SEO take to show results now?",
    a: "SEO still takes time, but direction should be visible early. Within 90–120 days, you should see clarity, alignment, and early movement. If everything feels unclear, the strategy is likely outdated.",
  },
  {
    q: "How do I verify if an SEO company in Pune understands modern SEO?",
    a: "Ask how they handle AI-driven search, answer-based visibility, and local behaviour. If these topics are avoided, they’re likely using pre-2023 SEO logic.",
  },
  {
    q: "What makes Versatile Advertising different from other SEO agencies in Pune?",
    a: "We don’t hide complexity; rather, we simplify it. Our SEO consultant services in Pune are built around explaining what’s happening, why it matters, and how it impacts your business.",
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

export default function SearchEngineOptimizationPage() {
  const related = serviceCards
    .filter((s) => s.slug !== "search-engine-optimization")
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
                    <Search size={30} strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                    SEO Agency in Pune • 2025
                  </span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.8vw,62px)] font-black leading-[1.06] tracking-tight text-[#001e5e]">
                  Versatile Advertising — SEO Agency in Pune for the Way Google
                  Actually Works in 2025.
                </h1>

                <div className="mt-6 space-y-3 text-[18px] font-medium leading-relaxed text-[#4a5878]">
                  <p className="font-bold text-[#001e5e]">
                    If SEO activities feel overwhelming today, it&rsquo;s not
                    because you&rsquo;re doing something wrong.
                  </p>
                  <p>
                    Most businesses come to us because the SEO that delivered
                    leads in 2021–2022 stopped converting after AI answers and
                    local behaviour signals reshaped Google search.
                  </p>
                  <p className="rounded-2xl border border-[#dce4f5] bg-white px-5 py-4 font-bold text-[#001e5e] shadow-sm">
                    Our work is built for businesses that require SEO aligned
                    with{" "}
                    <span className="text-[#eb0205]">
                      how Google evaluates visibility today, not how it ranked
                      pages a few years ago.
                    </span>
                  </p>
                </div>
              </div>

              {/* Sticky sidebar */}
              <aside className="lg:sticky lg:top-28">
                <div className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)]">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    Modern Search &amp; AI SEO
                  </p>

                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <Wallet size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Starting at
                        </dt>
                        <dd className="font-display text-[24px] font-bold">
                          From $500 / month
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Clock size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Early direction
                        </dt>
                        <dd className="text-[17px] font-bold">
                          90–120 days clarity
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <EnquiryTriggerButton
                      label="Request an SEO Audit"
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

        {/* Why SEO feels different in 2025 */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Search Evolution
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
              Why does SEO feel different (and harder) than it did a few years
              ago?
            </h2>
            <p className="mt-3 text-[17px] font-medium leading-relaxed text-[#4a5878]">
              We started hearing this question repeatedly after AI overview
              summaries began appearing ahead of traditional search results. In
              2025:
            </p>

            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {seoShifts2025.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#dce4f5] bg-[#f8faff] p-4 text-[15px] font-bold text-[#001e5e]"
                >
                  <Sparkles
                    size={18}
                    className="mt-0.5 shrink-0 text-[#eb0205]"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[16px] font-bold text-[#001e5e]">
              This is why many businesses say:
            </p>
            <ul className="mt-3 grid gap-3 md:grid-cols-3">
              {ownerSymptoms.map((s) => (
                <li
                  key={s}
                  className="rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] px-4 py-3.5 text-[15px] font-bold text-[#001e5e]"
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2 text-[16px] font-medium leading-relaxed text-[#4a5878]">
              <p>
                When rankings remain stable but engagement declines, it signals
                that search behaviour, not SEO effort, has shifted.
              </p>
              <p className="font-bold text-[#001e5e]">
                It&rsquo;s an algorithm evolution, and a modern Search Engine
                Optimisation Company in Pune must align its SEO activity with
                it, not against it.
              </p>
            </div>
          </div>
        </section>

        {/* AI-Driven Search & AEO */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* AI-Driven Search */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eef2fb] text-[#eb0205]">
                  <Bot size={24} />
                </span>
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  AI-Driven Search
                </span>
              </div>

              <h2 className="mt-4 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What is AI-driven search, and how does it affect my business
                visibility?
              </h2>
              <p className="mt-3 text-[16px] font-bold text-[#001e5e]">
                Today, Google doesn&rsquo;t just rank pages; it extracts answers.
              </p>

              <p className="mt-4 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                AI-driven search means:
              </p>
              <ul className="mt-2.5 space-y-2">
                {aiSearchPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] font-medium text-[#4a5878]">
                SEO strategies focused only on keyword rankings increasingly
                fail because AI systems prioritise clarity, experience, and
                trust over position alone.
              </p>

              <p className="mt-5 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                For your business, this means SEO must:
              </p>
              <ul className="mt-2.5 space-y-2">
                {aiSeoRequirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#001e5e]"
                    />
                    {req}
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-2xl bg-[#f5f8ff] px-4 py-3 text-[14px] font-bold text-[#001e5e]">
                If AI doesn&rsquo;t confidently summarise content, it will
                struggle to earn visibility even if it ranks. As an SEO company
                in Pune, we structure content so it can be understood, trusted,
                and surfaced by AI systems, not just crawled by bots.
              </p>
            </article>

            {/* AEO */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fde8e8] text-[#eb0205]">
                  <HelpCircle size={24} />
                </span>
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Answer Engine Optimisation (AEO)
                </span>
              </div>

              <h2 className="mt-4 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What is AEO, and why are FAQs no longer optional in SEO?
              </h2>

              <blockquote className="mt-4 rounded-2xl border-l-4 border-[#eb0205] bg-[#fff5f5] px-4 py-3 text-[15px] font-bold italic text-[#001e5e]">
                &ldquo;When your content doesn&rsquo;t answer the questions
                Google extracts, visibility drops even if your pages appear on
                page one.&rdquo;
              </blockquote>

              <p className="mt-4 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                AEO (Answer Engine Optimisation) has become essential because
                users no longer search in short keywords alone. They don&rsquo;t
                just type <strong className="text-[#001e5e]">&ldquo;SEO agency in Pune&rdquo;</strong> — they ask:
              </p>

              <ul className="mt-3 space-y-2">
                {aeoQuestions.map((q) => (
                  <li
                    key={q}
                    className="rounded-xl border border-[#dce4f5] bg-[#f8faff] px-4 py-2.5 text-[14px] font-bold text-[#001e5e]"
                  >
                    {q}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[14px] font-medium text-[#4a5878]">
                AEO means building content around real doubts and
                decision-making questions, not definitions. This is why
                Versatile Advertising emphasizes:
              </p>
              <ul className="mt-2.5 space-y-2">
                {aeoFocus.map((item) => (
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
              <p className="mt-4 text-[14px] font-bold text-[#001e5e]">
                That&rsquo;s how modern SEO earns trust before the enquiry
                happens.
              </p>
            </article>
          </div>
        </section>

        {/* GEO + Modern Implementation */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* GEO */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eef2fb] text-[#eb0205]">
                  <MapPin size={24} />
                </span>
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Local GEO Signals
                </span>
              </div>

              <h2 className="mt-4 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What is GEO, and why is local SEO in Pune more complex now?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                Local SEO is no longer limited to repeating &ldquo;Pune&rdquo;
                on a page. Google now considers:
              </p>
              <ul className="mt-3 space-y-2">
                {geoSignals.map((sig) => (
                  <li
                    key={sig}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {sig}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] font-medium text-[#4a5878]">
                In Pune, most high-intent searches convert only after map
                interactions and local trust signals, not after reading multiple
                websites.
              </p>

              <p className="mt-5 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                As a local SEO company in Pune, we optimise your content for:
              </p>
              <ul className="mt-2.5 space-y-2">
                {geoOptimisations.map((opt) => (
                  <li
                    key={opt}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#001e5e]"
                    />
                    {opt}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] font-bold text-[#001e5e]">
                This ensures visibility where customers are actually ready to
                act, not just where impressions look good.
              </p>
            </article>

            {/* How Versatile Advertising implements modern SEO */}
            <article className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Practical Execution
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-white sm:text-[30px]">
                How does Versatile Advertising implement modern SEO for
                businesses?
              </h2>
              <p className="mt-3 text-[16px] font-medium text-[#b8c7e6]">
                We do not execute SEO tasks simply to fill monthly
                reports—every action must justify its impact on visibility or
                enquiries. We don&rsquo;t start with any fake promises. We start
                with reality.
              </p>

              <p className="mt-5 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#fca5a5]">
                As experienced SEO experts in Pune, we focus on:
              </p>
              <ul className="mt-3 space-y-3">
                {implementationFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-[15px] font-semibold text-white"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[15px] font-semibold text-[#e2eaf8]">
                This is why businesses consider us among the best SEO agencies in
                Pune, where the SEO process is practical, explainable, and
                measurable.
              </p>
            </article>
          </div>
        </section>

        {/* Affordable SEO & E-commerce SEO */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Affordable SEO */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Efficiency First
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                Do you provide affordable SEO services in Pune without
                shortcuts?
              </h2>
              <p className="mt-3 text-[16px] font-bold text-[#001e5e]">
                Yes, but note that affordability today means efficiency, not
                cheap tactics.
              </p>
              <p className="mt-2 text-[15px] font-medium text-[#4a5878]">
                Our affordable SEO services in Pune are designed for businesses
                that need:
              </p>
              <ul className="mt-4 space-y-2.5">
                {affordableFeatures.map((feat) => (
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
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                You pay for impact, not for filler work that looks busy but has
                zero results.
              </p>
            </article>

            {/* E-commerce SEO */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={18} className="text-[#eb0205]" />
                <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  E-Commerce SEO
                </span>
              </div>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                Do you offer e-commerce SEO services in Pune?
              </h2>
              <p className="mt-3 text-[16px] font-bold text-[#001e5e]">
                Yes, but only where SEO can realistically support revenue.
              </p>
              <p className="mt-2 text-[15px] font-medium text-[#4a5878]">
                Our E-commerce SEO services in Pune focus on:
              </p>
              <ul className="mt-4 space-y-2.5">
                {ecommerceFeatures.map((feat) => (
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
              <p className="mt-5 flex items-start gap-2 rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] px-4 py-3 text-[14px] font-bold text-[#001e5e]">
                <AlertTriangle
                  size={17}
                  className="mt-0.5 shrink-0 text-[#eb0205]"
                />
                E-commerce SEO fails when margins, demand, or catalogue
                structure are ignored. If SEO cannot meaningfully support sales,
                we say that upfront.
              </p>
            </article>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                FAQ
              </span>
              <h2 className="mt-4 font-display text-[clamp(28px,3.8vw,48px)] font-black leading-tight text-[#001e5e]">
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
              Validate your SEO approach before committing to long-term
              execution.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[17px] font-medium text-[#c8d5ef]">
              Get clarity on AI-driven search, AEO, and local Pune visibility
              with an honest SEO consultation from Versatile Advertising.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <EnquiryTriggerButton label="Validate Your SEO Approach" />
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
