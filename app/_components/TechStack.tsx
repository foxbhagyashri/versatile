import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceCards } from "./serviceCards";

export default function TechStack() {
  return (
    <section id="tech" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-[clamp(34px,4.6vw,68px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
            Digital Marketing &amp; Messaging Services
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-[#4a5878] sm:text-xl">
            Social Media Marketing, SEO, Google Adwords, PPC Management, Bulk
            SMS, RCS SMS, and Meta WhatsApp built to grow your business.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map(({ slug, href, title, Icon, text }) => (
            <Link
              key={slug}
              href={href}
              className="group flex flex-col rounded-[28px] border border-[#dce4f5] bg-white/90 p-8 shadow-[0_12px_40px_rgba(0,30,94,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_20px_50px_rgba(0,30,94,0.16)]"
            >
              <span className="grid h-[84px] w-[84px] place-items-center rounded-[24px] bg-[#eef2fb] text-[#eb0205] shadow-[0_6px_18px_rgba(0,30,94,0.08)] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#eb0205] group-hover:text-white">
                <Icon size={44} strokeWidth={1.4} />
              </span>

              <h3 className="mt-6 font-sans text-2xl font-extrabold text-[#001e5e]">
                {title}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#4a5878]">
                {text}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-bold text-[#eb0205] transition-colors group-hover:text-[#001e5e]">
                Learn more <ArrowUpRight size={17} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
