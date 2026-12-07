"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Globe,
  MapPin,
  MousePointerClick,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";

type PainPoint = {
  title: string;
  tag: string;
  Icon: LucideIcon;
  text: string;
  solution: string;
};

const painPoints: PainPoint[] = [
  {
    title: "Leads Have Flatlined",
    tag: "Lead Gap",
    Icon: TrendingDown,
    text: "You’ve invested in digital marketing, but your leads have flatlined.",
    solution:
      "We diagnose funnel leaks and rebuild your campaigns around qualified PCMC & Pune buyer intent.",
  },
  {
    title: "Visitors Don’t Convert",
    tag: "Conversion Gap",
    Icon: Globe,
    text: "Your website looks fine — yet visitors don’t convert.",
    solution:
      "We pair high-speed UX with persuasive landing copy, trust signals, and instant enquiry triggers.",
  },
  {
    title: "Social Likes Without Sales",
    tag: "Social Gap",
    Icon: BarChart3,
    text: "Your social media seems active, yet you’re not winning customers.",
    solution:
      "We turn passive likes into measurable inquiries using hyper-local targeting and conversion funnels.",
  },
  {
    title: "Invisible Ad ROI",
    tag: "Ad Spend Gap",
    Icon: MousePointerClick,
    text: "You’re spending on ads, but the ROI remains invisible.",
    solution:
      "Every rupee is tracked via conversion pixels, negative keyword tuning, and transparent monthly reports.",
  },
  {
    title: "Need a Local Akurdi / PCMC Partner",
    tag: "Local Market",
    Icon: MapPin,
    text: "You’re in Akurdi / PCMC / Pune, you need a local partner who understands your market.",
    solution:
      "Based right in Akurdi, we know the PCMC–Pune customer mindset, search trends, and competitive landscape.",
  },
];

export default function CoreFeatures() {
  const [active, setActive] = useState(0);
  const current = painPoints[active];

  return (
    <section id="why-failing" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Left: sticky problem statement + agency promise */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e] shadow-sm">
              <AlertCircle size={14} className="text-[#eb0205]" />
              You Came Here Because Something Isn&rsquo;t Working
            </span>

            <h2 className="mt-5 font-display text-[clamp(32px,4vw,46px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
              Why is Your Digital Marketing Failing to Bring You Real Results in Pune?
            </h2>

            <p className="mt-5 max-w-[600px] text-[17px] font-medium leading-[1.75] text-[#4a5878]">
              These are exactly the pain points we address at{" "}
              <strong className="font-bold text-[#001e5e]">Versatile Advertising</strong> — the
              trusted digital marketing agency in Pune with over{" "}
              <strong className="font-bold text-[#eb0205]">9 years of experience</strong> and{" "}
              <strong className="font-bold text-[#001e5e]">200+ clients served</strong>.
            </p>

            {/* Active spotlight card */}
            <div className="relative mt-8 overflow-hidden rounded-[32px] bg-[#001e5e] p-7 text-white shadow-[0_24px_60px_rgba(0,30,94,0.28)] sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#eb0205]/25 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#fca5a5]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#eb0205] ring-4 ring-[#eb0205]/30" />
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(painPoints.length).padStart(2, "0")} Diagnosis
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-bold text-[#e2eaf8]">
                  {current.tag}
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-[26px] font-bold leading-tight text-white">
                {current.title}
              </h3>
              <p className="relative mt-2.5 text-[16px] font-medium leading-relaxed text-[#b8c7e6]">
                {current.solution}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {painPoints.map((p, i) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all ${i === active
                      ? "bg-[#eb0205] text-white shadow-sm"
                      : "bg-white/10 text-[#c8d5ef] hover:bg-white/20 hover:text-white"
                      }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-5 py-2.5 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(235,2,5,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#c90204]"
                >
                  Fix my marketing <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: 5 pain point cards */}
          <ul className="flex flex-col gap-4">
            {painPoints.map(({ title, tag, Icon, text }, i) => {
              const isActive = i === active;
              return (
                <li
                  key={title}
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative cursor-pointer overflow-hidden rounded-[28px] border p-6 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#eb0205] sm:p-7 ${isActive
                    ? "-translate-y-0.5 border-[#eb0205]/45 bg-white shadow-[0_20px_50px_rgba(0,30,94,0.14)] ring-1 ring-[#eb0205]/25"
                    : "border-[#dce4f5] bg-white/85 shadow-[0_8px_24px_rgba(0,30,94,0.06)] hover:bg-white"
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[96px] font-black leading-none transition-colors duration-300 ${isActive ? "text-[#fde8e8]" : "text-[#eef2fb]"
                      }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <span
                      className={`grid h-16 w-16 shrink-0 place-items-center rounded-[20px] transition-all duration-300 ${isActive
                        ? "scale-105 bg-[#eb0205] text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)]"
                        : "bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] group-hover:bg-[#001e5e] group-hover:text-white"
                        }`}
                    >
                      <Icon size={28} strokeWidth={1.6} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[12px] font-extrabold tracking-[0.2em] ${isActive ? "text-[#eb0205]" : "text-[#64748b]"
                            }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.12em] ${isActive
                            ? "bg-[#fde8e8] text-[#eb0205]"
                            : "bg-[#eef2fb] text-[#001e5e]"
                            }`}
                        >
                          {tag}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-[20px] font-bold leading-snug text-[#001e5e] sm:text-[22px]">
                        {text}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
