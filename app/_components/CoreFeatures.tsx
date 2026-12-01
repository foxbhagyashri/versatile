"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  FileText,
  House,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  title: string;
  tag: string;
  Icon: LucideIcon;
  text: string;
  highlight: string;
};

const features: Feature[] = [
  {
    title: "10 Homepages",
    tag: "10+ Layouts",
    Icon: House,
    text: "Choose from 10 unique homepage layouts crafted for different industries and creative styles.",
    highlight: "SaaS, agency, portfolio, and product launch homepages ready out of the box.",
  },
  {
    title: "90+ Innerpages",
    tag: "90+ Screens",
    Icon: FileText,
    text: "Ready-made inner pages including About, Contact, Blog, Services, and more for fast project delivery.",
    highlight: "Every supporting page shares the same visual tokens so nothing feels stitched on.",
  },
  {
    title: "Fully Responsive",
    tag: "Mobile First",
    Icon: Smartphone,
    text: "Every layout adapts cleanly to phones, tablets and desktops without extra work.",
    highlight: "Tested across breakpoints with touch-friendly spacing and fluid typography.",
  },
  {
    title: "Clean Code",
    tag: "Modular React",
    Icon: Code2,
    text: "Well-structured, documented code that is easy to read, extend and hand over to a team.",
    highlight: "Semantic markup and typed components built for long-term maintainability.",
  },
  {
    title: "Easy Customization",
    tag: "Design Tokens",
    Icon: SlidersHorizontal,
    text: "Change colors, fonts and spacing from a few variables instead of editing every file.",
    highlight: "Swap brand palettes and typography across the entire site in minutes.",
  },
];

export default function CoreFeatures() {
  const [active, setActive] = useState(0);
  const current = features[active];

  return (
    <section id="features" className="px-4 py-24 sm:px-6 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Left: sticky heading + active spotlight */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e8d8cf] bg-white/70 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38] shadow-sm">
              <Sparkles size={14} className="text-[#c98f79]" />
              Core Features
            </span>

            <h2 className="mt-6 font-display text-[clamp(36px,4.4vw,66px)] font-black leading-[1.06] tracking-tight text-[#2b2523]">
              Best Startup &amp; SaaS Landing Page Templates
            </h2>

            <p className="mt-6 max-w-[600px] text-[18px] font-medium leading-[1.75] text-[#5a4f4b]">
              Launch your startup with premium SaaS Landing Page Templates,
              Multipurpose Business HTML Templates, and Creative Agency React
              Templates.
            </p>

            {/* Active feature spotlight card */}
            <div className="relative mt-10 overflow-hidden rounded-[32px] bg-[#3a2c28] p-7 text-white shadow-[0_24px_60px_rgba(58,44,40,0.28)] sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#e8b8a5]/20 blur-2xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#9cc8b4]/15 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#e8b8a5]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9cc8b4] ring-4 ring-[#9cc8b4]/25" />
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(features.length).padStart(2, "0")} Highlight
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-bold text-[#f3e6df]">
                  {current.tag}
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-[28px] font-bold leading-tight text-white">
                {current.title}
              </h3>
              <p className="relative mt-2.5 text-[16px] font-medium leading-relaxed text-[#d9c7bf]">
                {current.highlight}
              </p>

              {/* Quick selector pills */}
              <div className="relative mt-6 flex flex-wrap gap-2">
                {features.map((f, i) => (
                  <button
                    key={f.title}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all ${
                      i === active
                        ? "bg-[#e8b8a5] text-[#3a2c28]"
                        : "bg-white/10 text-[#d9c7bf] hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <div className="relative mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e8b8a5] px-5 py-2.5 text-[14px] font-bold text-[#3a2c28] transition-all hover:-translate-y-0.5 hover:bg-[#f0c8b8]"
                >
                  Explore services <ArrowRight size={16} />
                </Link>
                <span className="text-[13px] font-semibold text-[#b8a59d]">
                  Hover or tap any feature card
                </span>
              </div>
            </div>
          </div>

          {/* Right: interactive feature cards */}
          <ul className="flex flex-col gap-5">
            {features.map(({ title, tag, Icon, text }, i) => {
              const isActive = i === active;
              return (
                <li
                  key={title}
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative cursor-pointer overflow-hidden rounded-[32px] border p-6 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#9cc8b4] sm:p-8 ${
                    isActive
                      ? "-translate-y-0.5 border-[#9cc8b4]/50 bg-white shadow-[0_24px_60px_rgba(185,128,108,0.18)] ring-1 ring-[#9cc8b4]/30"
                      : "border-white/80 bg-[#fffaf6]/80 shadow-[0_10px_30px_rgba(185,128,108,0.07)] hover:bg-white"
                  }`}
                >
                  {/* Large background index number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[110px] font-black leading-none transition-colors duration-300 ${
                      isActive ? "text-[#edf6f1]" : "text-[#f3ece8]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
                    <span
                      className={`grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[22px] transition-all duration-300 sm:h-[80px] sm:w-[80px] ${
                        isActive
                          ? "scale-105 bg-[#9cc8b4] text-white shadow-[0_12px_28px_rgba(156,200,180,0.5)]"
                          : "bg-white text-[#c98f79] shadow-[0_6px_18px_rgba(0,0,0,0.06)] ring-1 ring-black/5 group-hover:bg-[#e8b8a5] group-hover:text-white"
                      }`}
                    >
                      <Icon size={34} strokeWidth={1.5} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`text-[12px] font-extrabold tracking-[0.2em] ${
                            isActive ? "text-[#5f9b80]" : "text-[#8a7a76]"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.12em] ${
                            isActive
                              ? "bg-[#eef7f3] text-[#497c65]"
                              : "bg-[#f5ebe5] text-[#7a5249]"
                          }`}
                        >
                          {tag}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-[24px] font-bold leading-tight text-[#2f2523] sm:text-[28px]">
                        {title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[16px] font-medium leading-relaxed text-[#5a4f4b] sm:text-[17px]">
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
