import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Megaphone,
  Palette,
  Search,
  Share2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

type DetailedService = {
  number: string;
  title: string;
  href: string;
  Icon: LucideIcon;
  problemLabel: string;
  problems: string[];
  solutionLabel: string;
  solutions: string[];
  subItems?: { name: string; desc: string }[];
  highlightLabel?: string;
  highlightText?: string;
};

const detailedServices: DetailedService[] = [
  {
    number: "01",
    title: "Search Engine Optimisation (SEO): How We Help You Get Found First",
    href: "/services/search-engine-optimization",
    Icon: Search,
    problemLabel: "The Problem",
    problems: [
      "Your website exists — but Google barely knows it.",
      "You’re missing from the first page when people search for your services in Pune, PCMC, or Akurdi.",
      "Competitors with weaker offerings outrank you, steal your traffic, and win your leads.",
    ],
    solutionLabel: "The Solution",
    solutions: [
      "At Versatile Advertising, we optimise your website structure, on-page SEO, and local signals to make search engines fall in love with your brand.",
      "From keyword research (like “digital marketing company in Pune” or “best SEO agency near Akurdi”) to content optimisation, technical audits, and Google Business Profile enhancement, we make sure your brand shows up when and where your prospects are searching.",
    ],
  },
  {
    number: "02",
    title: "Social Media Marketing (SMM)",
    href: "/services/social-media-marketing",
    Icon: Share2,
    problemLabel: "Problem",
    problems: ["Your posts get likes, but no business."],
    solutionLabel: "Solution",
    solutions: [
      "We create social campaigns with clear conversion paths (e.g., landing pages + lead forms) and target audiences in Pune/PCMC who are ready to buy.",
    ],
    highlightLabel: "Result Example",
    highlightText:
      "A retail outlet in Akurdi increased in-store visits by 170% within 4 months.",
  },
  {
    number: "03",
    title: "Social Media Optimisation (SMO)",
    href: "/services/social-media-marketing",
    Icon: TrendingUp,
    problemLabel: "Problem",
    problems: ["Your brand profile is unoptimized and hidden."],
    solutionLabel: "Solution",
    solutions: [
      "We optimise your profiles, content cadence, hashtags, and localisation (Pune/PCMC) so you surface when prospects search for “digital marketing pune” and related local queries.",
    ],
  },
  {
    number: "04",
    title: "Google Ads (PPC/AdWords)",
    href: "/services/google-adwords",
    Icon: Megaphone,
    problemLabel: "Problem",
    problems: ["You run ads, but the cost per lead is high or the quality is low."],
    solutionLabel: "Solution",
    solutions: [
      "We target high-intent searchers in Pune/PCMC, refine bids and conversions until your cost per meaningful action drops.",
    ],
    highlightLabel: "Result Example",
    highlightText:
      "A manufacturing service company in PCMC cut the cost per lead from ₹280 to ₹95 in 3 months.",
  },
  {
    number: "05",
    title: "Website Development",
    href: "/contact",
    Icon: Code2,
    subItems: [
      { name: "WordPress Websites", desc: "Custom, mobile-first, built for SEO." },
      { name: "E-commerce Development", desc: "Sell online effectively with WooCommerce/Shopify or custom." },
      { name: "Custom Builds (React, PHP)", desc: "For businesses needing advanced functionality and speed." },
    ],
    problemLabel: "Problem Solved",
    problems: [
      "You have a website, but it doesn’t convert, loads slowly, or doesn’t reflect your brand’s quality.",
    ],
    solutionLabel: "Outcome",
    solutions: [
      "A high-performance website that acts as your 24/7 salesperson, integrated with your marketing strategy.",
    ],
  },
  {
    number: "06",
    title: "Designing",
    href: "/contact",
    Icon: Palette,
    subItems: [
      { name: "Logo Design", desc: "Your brand’s visual foundation." },
      { name: "Graphic Design", desc: "Advertising visuals, social media creatives, brochures." },
      { name: "Video & Motion Graphics", desc: "Communicate your story, engage your audience." },
      { name: "Brochures & Print Design", desc: "Offline assets that align with your online presence." },
    ],
    problemLabel: "Problem Solved",
    problems: [
      "Without strong design, trust and perceived value drop — especially in a competitive market like Pune/PCMC.",
    ],
    solutionLabel: "Outcome",
    solutions: [
      "Visuals that match your ambition and drive credibility + leads.",
    ],
  },
];

export default function HomeServicesSolutions() {
  return (
    <section id="solutions" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
            Full-Stack Solutions
          </span>
          <h2 className="mt-5 font-display text-[clamp(32px,4.2vw,46px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
            What Digital Marketing Services Do We Offer in Pune and How Can They Solve Your
            Business Challenges?
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {detailedServices.map((service) => {
            const Icon = service.Icon;
            return (
              <article
                key={service.number}
                className="flex flex-col rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_12px_36px_rgba(0,30,94,0.08)] transition-all duration-300 hover:border-[#eb0205]/40 hover:shadow-[0_20px_50px_rgba(0,30,94,0.14)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-[#eef2fb] text-[#eb0205] ring-1 ring-[#dce4f5]">
                      <Icon size={28} strokeWidth={1.6} />
                    </span>
                    <div>
                      <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                        Service {service.number}
                      </span>
                      <h3 className="mt-1 font-display text-[22px] font-bold leading-snug text-[#001e5e] sm:text-[24px]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {service.subItems && (
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {service.subItems.map((sub) => (
                      <li
                        key={sub.name}
                        className="rounded-2xl border border-[#dce4f5] bg-[#f8faff] px-4 py-3"
                      >
                        <p className="text-[14px] font-extrabold text-[#001e5e]">{sub.name}</p>
                        <p className="mt-0.5 text-[13px] font-medium text-[#4a5878]">{sub.desc}</p>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#fbd0d0] bg-[#fff5f5] p-4">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#eb0205]">
                      {service.problemLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[14px] font-medium leading-relaxed text-[#4a5878]">
                      {service.problems.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#dce4f5] bg-[#f5f8ff] p-4">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e]">
                      {service.solutionLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[14px] font-medium leading-relaxed text-[#4a5878]">
                      {service.solutions.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {service.highlightText && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#001e5e] px-4 py-3 text-white">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#eb0205]" />
                    <p className="text-[14px] font-semibold leading-snug">
                      <span className="text-[#fca5a5]">{service.highlightLabel}: </span>
                      {service.highlightText}
                    </p>
                  </div>
                )}

                <div className="mt-auto pt-5">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#eb0205] transition-colors hover:text-[#001e5e]"
                  >
                    Discuss this service <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
