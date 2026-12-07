import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  Share2,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Header from "../../_components/Header";
import Footer from "../../_components/Footer";
import EnquiryTriggerButton from "../../_components/EnquiryTriggerButton";
import { serviceCards } from "../../_components/serviceCards";

export const metadata: Metadata = {
  title: "Social Media Agency in Pune | Social Media Marketing – Versatile Advertising",
  description:
    "Versatile Advertising is a performance-first social media agency in Pune helping businesses generate real leads through Instagram, Facebook, and LinkedIn strategy and ads.",
  alternates: { canonical: "/services/social-media-marketing" },
  openGraph: {
    title: "Social Media Agency in Pune – Versatile Advertising",
    description:
      "Turn social media from a daily effort into a predictable lead-generation asset with Versatile Advertising in Pune.",
    url: "/services/social-media-marketing",
    type: "website",
  },
};

const ownerQuotes = [
  "“We post regularly, but leads are random.”",
  "“Our ads run, but we don’t know what metric to track.”",
  "“Engagement is there, sales are not.”",
  "“Every agency promises growth, but nothing changes.”",
];

const processSteps = [
  {
    step: "Step 1",
    title: "Audience & Buyer Intent Mapping",
    intro:
      "We understand how your ideal customers in Pune discover services, compare options, and make buying decisions. This helps us define the right audience, messaging angles, and intent stages before spending a single rupee on ads.",
    bullets: [],
    outro: "",
  },
  {
    step: "Step 2",
    title: "Funnel & Content Strategy Design",
    intro: "Instead of random posting, we design content for:",
    bullets: [
      "Awareness (problem recognition)",
      "Trust (authority and credibility)",
      "Conversion (lead actions)",
    ],
    outro: "Each post, reel, or ad has a defined role in the buyer journey.",
  },
  {
    step: "Step 3",
    title: "Paid Advertising Alignment",
    intro: "We align Facebook and Instagram ads with buyer psychology, ensuring:",
    bullets: [
      "Scroll-stopping creatives",
      "Clear intent-based messaging",
      "Correct audience segmentation",
      "Ads that match landing pages or WhatsApp flows",
    ],
    outro: "This prevents wasted ad spend and improves lead quality.",
  },
  {
    step: "Step 4",
    title: "Conversion Path & Follow-Up Optimization",
    intro: "Leads fail when follow-ups are weak. We structure:",
    bullets: [
      "Landing pages or WhatsApp funnels",
      "Retargeting for warm audiences",
      "Drop-off point fixes across the journey",
    ],
    outro: "This ensures interest turns into actual enquiries.",
  },
  {
    step: "Step 5",
    title: "Performance Tracking & Controlled Scaling",
    intro: "We track metrics that matter:",
    bullets: [
      "Cost per lead (CPL)",
      "Lead quality",
      "Conversion consistency",
      "ROI trends",
    ],
    outro: "Only what proves profitable is scaled—nothing else.",
  },
];

const q3Differentiators = [
  "Analyze how your customers in Pune discover, compare, and decide",
  "Identify where attention is being lost in your current funnel",
  "Design content for awareness, trust, and conversion—not just reach",
  "Align ads, creatives, landing pages, and follow-ups into one system",
];

const q4Failures = [
  "Ads are run without understanding buying psychology",
  "Content speaks about the brand, not the customer’s problem",
  "There is no retargeting or follow-up process",
  "Success is measured in likes instead of leads",
];

const q5AdFailures = [
  "Audience targeting is too broad or irrelevant",
  "Creatives are not designed in such a way that they stop the scroll",
  "Messaging doesn’t match user intent",
  "There is no landing or WhatsApp funnel",
  "Retargeting is ignored",
];

const q6Platforms = [
  "Facebook & Instagram are suitable for local services and B2C",
  "LinkedIn works for B2B, IT, and high-ticket services",
  "Reels and Shorts build trust and brand recall at scale",
];

const q7Timelines = [
  { period: "First 30 days", detail: "Audience clarity and performance signals" },
  { period: "45–60 days", detail: "Consistent lead flow" },
  { period: "90 days", detail: "Scalable and controlled ROI" },
];

const q8RedFlags = [
  "Reports show numbers, not business impact",
  "Leads are inconsistent or of poor quality",
  "“Algorithm” is used as an excuse",
  "No clear answer on ROI or CPL",
];

const q9Audiences = [
  "A startup validating demand",
  "A local business expanding across Pune",
  "A service brand scaling lead volume",
  "An established company fixing inefficient ad spend",
];

const q10Expectations = [
  "Improved lead quality within 30–45 days",
  "Better cost-per-lead control",
  "Stronger brand recall across platforms",
  "Clear data-backed decisions, not assumptions",
];

const q11Solutions = [
  "Auditing existing campaigns and funnels",
  "Identifying drop-off points in the user journey",
  "Fixing messaging mismatches between ads and landing pages",
  "Scaling only what proves profitable",
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does social media feel busy but unproductive for most Pune businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most businesses treat social media as a design or posting task instead of a revenue channel. Versatile Advertising restructures your presence around buyer intent, conversion journeys, and measurable outcomes.",
      },
    },
    {
      "@type": "Question",
      name: "What is the process we follow at Versatile Advertising?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We follow a 5-step process: Audience & Buyer Intent Mapping, Funnel & Content Strategy Design, Paid Advertising Alignment, Conversion Path & Follow-Up Optimization, and Performance Tracking & Controlled Scaling.",
      },
    },
    {
      "@type": "Question",
      name: "What does a professional social media agency in Pune actually do differently?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We analyze how Pune customers discover and decide, identify funnel drop-offs, design content for awareness, trust, and conversion, and align ads, creatives, landing pages, and follow-ups into one system.",
      },
    },
    {
      "@type": "Question",
      name: "Is social media marketing truly worthwhile for Pune's businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, when done with intent and structure—attracting the right audience, qualifying them with targeted content, and converting them through effective ads and retargeting.",
      },
    },
    {
      "@type": "Question",
      name: "Why do Facebook and Instagram ads fail for so many businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ads fail due to broad targeting, weak creatives, intent mismatch, missing landing or WhatsApp funnels, and ignored retargeting.",
      },
    },
    {
      "@type": "Question",
      name: "Which platform is actually best for lead generation in Pune?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Facebook & Instagram fit local services and B2C, LinkedIn works for B2B, IT, and high-ticket services, and Reels & Shorts build trust and brand recall at scale.",
      },
    },
    {
      "@type": "Question",
      name: "How long does social media marketing take to show real results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "First 30 days: audience clarity and performance signals. 45–60 days: consistent lead flow. 90 days: scalable and controlled ROI.",
      },
    },
    {
      "@type": "Question",
      name: "How do I know if my current social media agency is underperforming?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Red flags include reports showing numbers without business impact, inconsistent or low-quality leads, blaming the algorithm, and no clear answer on ROI or CPL.",
      },
    },
    {
      "@type": "Question",
      name: "Is Versatile Advertising suitable for startups and growing brands in Pune?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes—whether you are a startup validating demand, a local business expanding across Pune, a service brand scaling lead volume, or an established company fixing inefficient ad spend.",
      },
    },
    {
      "@type": "Question",
      name: "What results can businesses realistically expect from social media marketing in Pune?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Improved lead quality within 30–45 days, better cost-per-lead control, stronger brand recall across platforms, and clear data-backed decisions.",
      },
    },
    {
      "@type": "Question",
      name: "How do you help businesses struggling with low ROI from social media ads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We audit existing campaigns and funnels, identify user-journey drop-offs, fix messaging mismatches between ads and landing pages, and scale only what proves profitable.",
      },
    },
  ],
};

export default function SocialMediaMarketingPage() {
  const related = serviceCards
    .filter((s) => s.slug !== "social-media-marketing")
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header />

      <main>
        {/* Hero + Sidebar */}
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
                    <Share2 size={30} strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                    Social Media Agency in Pune
                  </span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.8vw,68px)] font-black leading-[1.06] tracking-tight text-[#001e5e]">
                  Versatile Advertising — Social Media Agency in Pune That Helps
                  Businesses To Generate Real Leads.
                </h1>

                <div className="mt-6 space-y-3 text-[18px] font-medium leading-relaxed text-[#4a5878]">
                  <p className="font-bold text-[#001e5e]">
                    You are not short of posts. You are not invisible on Instagram or
                    Facebook. And still leads are not converting, ads feel
                    expensive, and results never feel stable.
                  </p>
                  <p>
                    This is the truth for most businesses before they work with a
                    professional social media agency in Pune, companies actually
                    rely on for outcomes, not activity.
                  </p>
                  <p className="rounded-2xl border border-[#dce4f5] bg-white px-5 py-4 font-bold text-[#001e5e] shadow-sm">
                    At Versatile Advertising, we exist for one reason:{" "}
                    <span className="text-[#eb0205]">
                      to turn social media from a daily effort into a predictable
                      business asset.
                    </span>
                  </p>
                </div>
              </div>

              {/* Sticky quick-facts sidebar */}
              <aside className="lg:sticky lg:top-28">
                <div className="rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)]">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    Performance Social Media
                  </p>

                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <Wallet size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Starting at
                        </dt>
                        <dd className="font-display text-[24px] font-bold">
                          From $400 / month
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Clock size={20} className="mt-0.5 shrink-0 text-[#eb0205]" />
                      <div>
                        <dt className="text-[13px] font-semibold text-[#b8c7e6]">
                          Lead momentum
                        </dt>
                        <dd className="text-[17px] font-bold">
                          30–45 days initial signal
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3">
                    <EnquiryTriggerButton
                      label="Book a Strategy Call"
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

        {/* Q1 */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Q1 • The Core Problem
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
              Why does social media feel busy but unproductive for most Pune
              businesses?
            </h2>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-[#4a5878]">
              The reason behind this is that most businesses are active on social
              media, but not working strategically. We regularly meet business
              owners who come up and say:
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ownerQuotes.map((quote) => (
                <li
                  key={quote}
                  className="rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] px-5 py-4 text-[16px] font-bold text-[#001e5e]"
                >
                  {quote}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 text-[17px] font-medium leading-relaxed text-[#4a5878]">
              <p>
                It&rsquo;s because social media is treated as a design or posting
                task instead of a revenue channel.
              </p>
              <p className="font-semibold text-[#001e5e]">
                As a performance-first social media marketing agency in Pune,
                Versatile Advertising restructures your presence around buyer
                intent, conversion journeys, and measurable outcomes that finally
                give you the results.
              </p>
            </div>
          </div>
        </section>

        {/* Q2: 5-Step Process */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px]">
            <div className="max-w-4xl">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q2 • Our Framework
              </span>
              <h2 className="mt-2 font-display text-[clamp(28px,3.6vw,46px)] font-black leading-tight text-[#001e5e]">
                What is the process we follow at Versatile Advertising?
              </h2>
              <p className="mt-3 text-[17px] font-medium text-[#4a5878]">
                We follow a structured, performance-first process designed to
                remove guesswork and make social media a predictable
                lead-generation channel for Pune businesses.
              </p>
            </div>

            <ol className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {processSteps.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_32px_rgba(0,30,94,0.08)]"
                >
                  <span className="inline-flex w-fit rounded-full bg-[#eb0205] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-[22px] font-bold text-[#001e5e]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                    {item.intro}
                  </p>

                  {item.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-[14px] font-semibold text-[#001e5e]"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#eb0205]"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.outro && (
                    <p className="mt-auto pt-4 text-[14px] font-bold text-[#001e5e]">
                      {item.outro}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Q3 & Q4 */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Q3 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q3 • Agency Difference
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                What does a professional social media agency in Pune actually do
                differently?
              </h2>
              <p className="mt-3 text-[16px] font-medium text-[#4a5878]">
                A real social media agency for Pune businesses should do far more
                than create posts or boost ads. At Versatile Advertising, we:
              </p>
              <ul className="mt-5 space-y-2.5">
                {q3Differentiators.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                This depth is what separates us from most social media marketing
                companies in Pune that focus on deliverables instead of outcomes.
              </p>
            </article>

            {/* Q4 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q4 • Business Value
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Is social media marketing truly worthwhile for Pune&rsquo;s
                businesses?
              </h2>
              <p className="mt-3 text-[16px] font-bold text-[#001e5e]">
                The answer is yes, when it is done with intent and structure.
              </p>
              <p className="mt-2 text-[15px] font-medium text-[#4a5878]">
                Social media efforts fail when:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q4Failures.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#4a5878]"
                  >
                    <AlertTriangle
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                As the top social media marketing company in Pune, our strategy is
                designed to attract the right audience, qualify them through
                targeted content, and convert them through effective ads, making
                it a profitable approach, not an experimental one.
              </p>
            </article>
          </div>
        </section>

        {/* Q5 & Q6 */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Q5 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q5 • Ad Diagnostics
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Why do Facebook and Instagram ads fail for so many businesses?
              </h2>
              <p className="mt-3 text-[16px] font-medium text-[#4a5878]">
                This is one of the most common frustrations we hear from
                business owners. Ads fail not because Facebook is saturated, but
                because of the following reasons:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q5AdFailures.map((reason) => (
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
                As an experienced Facebook marketing company in Pune, Versatile
                Advertising fixes the entire conversion path from the first scroll
                to the final enquiry, so ad spend stops leaking.
              </p>
            </article>

            {/* Q6 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q6 • Channel Fit
              </span>
              <h2 className="mt-2 font-display text-[26px] font-black leading-snug text-[#001e5e] sm:text-[30px]">
                Which platform is actually best for lead generation in Pune?
              </h2>
              <p className="mt-3 text-[16px] font-medium text-[#4a5878]">
                There is no universal answer for this question. Based on Pune
                market behavior:
              </p>
              <ul className="mt-5 space-y-3">
                {q6Platforms.map((platform) => (
                  <li
                    key={platform}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#dce4f5] bg-[#f8faff] px-4 py-3 text-[15px] font-bold text-[#001e5e]"
                  >
                    <Target
                      size={18}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {platform}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                As a strategic social media advertising agency in Pune, we
                select platforms based on buyer behavior, not trends or
                assumptions.
              </p>
            </article>
          </div>
        </section>

        {/* Q7: Timelines */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1600px] rounded-[36px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
              Q7 • Realistic Timelines
            </span>
            <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-white">
              How long does social media marketing take to show real results?
            </h2>
            <p className="mt-2 text-[16px] font-medium text-[#b8c7e6]">
              Honest timelines matter. With a structured approach, our result
              timeline is:
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {q7Timelines.map((item, i) => (
                <div
                  key={item.period}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5"
                >
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#fca5a5]">
                    Phase 0{i + 1}
                  </span>
                  <h3 className="mt-1 font-display text-[24px] font-bold text-white">
                    {item.period}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-medium text-[#e2eaf8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[15px] font-semibold text-[#e2eaf8]">
              Unlike a generic SMM company in Pune, we do not chase quick wins
              that collapse later. We build systems that grow stronger over
              time.
            </p>
          </div>
        </section>

        {/* Q8, Q9, Q10, Q11 */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-2">
            {/* Q8 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q8 • Agency Red Flags
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                How do I know if my current social media agency is
                underperforming?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                If you come across any of these situations, it&rsquo;s a red flag:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q8RedFlags.map((flag) => (
                  <li
                    key={flag}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <AlertTriangle
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {flag}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                As a transparent social media agency in Pune, Versatile
                Advertising connects every action to a measurable business outcome
                so you always know where your money is going.
              </p>
            </article>

            {/* Q9 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q9 • Who It&rsquo;s For
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                Is Versatile Advertising suitable for startups and growing
                brands in Pune?
              </h2>
              <p className="mt-3 text-[15px] font-bold text-[#001e5e]">
                Absolutely. Whether you are:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q9Audiences.map((aud) => (
                  <li
                    key={aud}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {aud}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                As a trusted social media marketing company in Pune, our job is
                to understand where your brand stands today and help you grow
                step by step, without wasting time or resources.
              </p>
            </article>

            {/* Q10 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q10 • Expected Outcomes
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                What results can businesses realistically expect from social
                media marketing in Pune?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                Realistic expectations matter. With Versatile Advertising, clients
                typically see:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q10Expectations.map((exp) => (
                  <li
                    key={exp}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <TrendingUp
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {exp}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                That&rsquo;s the difference between random posting and focused
                execution from a social media advertising agency in Pune.
              </p>
            </article>

            {/* Q11 */}
            <article className="rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_34px_rgba(0,30,94,0.08)] sm:p-9">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Q11 • Fixing Low ROI
              </span>
              <h2 className="mt-2 font-display text-[24px] font-black leading-snug text-[#001e5e] sm:text-[28px]">
                How do you help businesses struggling with low ROI from social
                media ads?
              </h2>
              <p className="mt-3 text-[15px] font-medium text-[#4a5878]">
                A low ROI is usually due to a strategy issue, not a platform
                problem. We solve this issue by:
              </p>
              <ul className="mt-4 space-y-2.5">
                {q11Solutions.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#001e5e]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#eb0205]"
                    />
                    {sol}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-bold text-[#001e5e]">
                This performance-first mindset separates us from average social
                media marketing companies in Pune.
              </p>
            </article>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-[72px]">
          <div className="mx-auto max-w-[1400px] rounded-[36px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-12 text-center text-white shadow-[0_28px_70px_rgba(0,30,94,0.30)] sm:px-12 sm:py-14">
            <h2 className="mx-auto max-w-4xl font-display text-[clamp(26px,3.4vw,44px)] font-black leading-tight text-white">
              If your ads are running but leads are not converting, the problem
              is strategy—not social media itself.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-[17px] font-medium leading-relaxed text-[#c8d5ef]">
              Work with a results-driven social media marketing agency that Pune
              businesses rely on for predictable leads, controlled ad spend, and
              long-term growth.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <EnquiryTriggerButton label="Get Free Social Media Audit" />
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
