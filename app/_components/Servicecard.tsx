"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChartLine,
  CodeXml,
  FileText,
  House,
  Images,
  Pin,
  Smartphone,
  Type,
  Wrench,
  Globe,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  title: string;
  label: string; // short text for the timeline
  Icon: LucideIcon;
  text: string;
  href?: string; // optional service page link
};

const features: Feature[] = [
  {
    title: "10 Homepages",
    label: "05 Homepages",
    Icon: House,
    text: "Choose from 10 unique homepage layouts crafted for different industries and creative styles.",
  },
  {
    title: "90+ Innerpages",
    label: "90+ Innerpages",
    Icon: FileText,
    text: "Ready-made inner pages including About, Contact, Blog, Services, and more for fast project delivery.",
    href: "/services/innerpages", // change to your real service page
  },
  {
    title: "Fully Responsive",
    label: "Fully Responsive",
    Icon: Smartphone,
    text: "Designed with mobile-first principles for a seamless experience across all screen sizes.",
  },
  {
    title: "Cross-Browser Ready",
    label: "W3C Validated",
    Icon: Globe,
    text: "Tested on current versions of Chrome, Safari, Firefox and Edge for consistent results.",
  },
  {
    title: "Theme Variables",
    label: "Theme Variables",
    Icon: SlidersHorizontal,
    text: "Change colors, fonts and spacing from a few variables instead of editing every file.",
  },
  {
    title: "Clean Coded",
    label: "Clean Coded",
    Icon: CodeXml,
    text: "Semantic HTML, organized CSS/JS, and scalable structure make editing and extension straightforward.",
  },
  {
    title: "Google Font",
    label: "Google Font",
    Icon: Type,
    text: "Typography powered by Google Fonts with broad style and weight options to enhance branding.",
  },
  {
    title: "Easy Customization",
    label: "Easy Customization",
    Icon: Wrench,
    text: "Built for developers and designers to modify colors, layouts, and components quickly.",
  },
  {
    title: "Sticky Headers & Sidebars",
    label: "Sticky Headers",
    Icon: Pin,
    text: "Boost navigation usability with sticky interface elements that stay in view while users scroll.",
  },
  {
    title: "Owl Carousel",
    label: "Owl Carousel",
    Icon: Images,
    text: "Responsive sliders with autoplay, touch support, and navigation arrows for smooth content browsing.",
  },
  {
    title: "SEO Optimized",
    label: "SEO Optimized",
    Icon: ChartLine,
    text: "Clean structure and optimized assets help improve discoverability in search engines.",
    href: "/services/seo", // change to your real service page
  },
];

const WINDOW = 5; // timeline items visible at once

type CardProps = {
  item: Feature;
  index: number;
  active: number;
  setActive: (index: number) => void;
};

function Card({ item, index, active, setActive }: CardProps) {
  const { title, Icon, text, href } = item;
  const isActive = index === active;

  return (
    <li
      tabIndex={0}
      data-feature={index}
      onFocus={() => setActive(index)}
      className={`flex items-start gap-6 rounded-[36px] border border-l-[3px] p-7 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#9cc8b4] sm:gap-8 sm:px-10 sm:py-9 ${isActive
        ? "border-white border-l-[#9cc8b4] bg-white shadow-[0_24px_60px_rgba(185,128,108,0.18)]"
        : "border-white/80 bg-[#fffaf6]/60 shadow-[0_8px_30px_rgba(185,128,108,0.06)]"
        }`}
    >
      <span
        className={`grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[22px] transition-all duration-300 sm:h-[84px] sm:w-[84px] ${isActive
          ? "scale-110 bg-[#9cc8b4] text-white shadow-[0_12px_28px_rgba(156,200,180,0.55)]"
          : "bg-[#eef3f6] text-[#3f4a50] shadow-[0_6px_18px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
          }`}
      >
        <Icon size={34} strokeWidth={1.5} />
      </span>

      <div className="min-w-0 pt-1">
        <span className="text-[12px] font-extrabold tracking-[0.2em] text-[#8a7a76]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 font-display text-[26px] font-bold leading-tight text-[#2f2523] sm:text-[30px]">
          {title}
        </h3>
        <p className="mt-3 text-[17px] font-medium leading-relaxed text-[#5a4f4b] sm:text-[18px]">
          {text}
        </p>

        {href && (
          <Link
            href={href}
            className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-[#2f2523] transition-colors hover:text-[#9cc8b4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9cc8b4]"
          >
            View service
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        )}
      </div>
    </li>
  );
}

export default function CoreFeatures() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // The card crossing the middle of the viewport becomes active.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.feature));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    root
      .querySelectorAll<HTMLElement>("[data-feature]")
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  // Keep the active item inside a sliding window so the sticky column fits the screen.
  const start = Math.min(
    Math.max(active - Math.floor(WINDOW / 2), 0),
    features.length - WINDOW
  );
  const visible = features.slice(start, start + WINDOW);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="px-4 py-24 sm:px-6 lg:px-[72px]"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
          {/* Left: sticky intro + timeline */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center rounded-full border border-[#e8d8cf] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
              Core Features
            </span>

            <h2 className="mt-8 font-display text-[clamp(40px,4.6vw,76px)] font-extrabold leading-[1.08] tracking-tight text-[#2b2523]">
              Best Startup &amp; SaaS Landing Page Templates
            </h2>

            <p className="mt-8 max-w-[640px] text-[18px] font-medium leading-[1.75] text-[#5a4f4b] sm:text-[19px]">
              Launch your startup with premium SaaS Landing Page Templates,
              Multipurpose Business HTML Templates, and Creative Agency React
              Templates.
            </p>

            {/* Timeline */}
            <ul className="relative mt-10 hidden lg:block before:absolute before:bottom-0 before:left-[5px] before:top-0 before:w-px before:bg-[#e5d6cd]">
              {visible.map((f, i) => {
                const idx = start + i;
                const isActive = idx === active;
                return (
                  <li
                    key={f.label}
                    className="relative flex items-center py-3.5 pl-9"
                  >
                    <span
                      className={`absolute left-[5px] top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${isActive
                        ? "h-3 w-3 bg-[#e8b8a5] ring-[8px] ring-[#e8b8a5]/25"
                        : "h-2 w-2 bg-[#2b2523]"
                        }`}
                    />
                    <span
                      className={`text-[13px] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 ${isActive
                        ? "translate-x-2 text-[#e8b8a5]"
                        : "text-[#2b2523]"
                        }`}
                    >
                      {f.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: all cards, scrolling past the sticky left column */}
          <ul className="flex flex-col gap-6">
            {features.map((f, i) => (
              <Card
                key={f.title}
                item={f}
                index={i}
                active={active}
                setActive={setActive}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}