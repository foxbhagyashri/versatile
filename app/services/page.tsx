import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CodeXml,
  Headphones,
  Palette,
  Plus,
  Rocket,
  Search,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import PageShell from "../PageShell";

export const metadata: Metadata = {
  title: "Services – DesignHub",
  description:
    "Website design, React development, SEO and launch support from the DesignHub team.",
};

type Service = {
  title: string;
  text: string;
  Icon: LucideIcon;
  points: string[];
};

const services: Service[] = [
  {
    title: "Website Design",
    Icon: Palette,
    text: "Modern, conversion-focused layouts that match your brand from the first scroll.",
    points: ["Custom UI design", "Design system and tokens", "Motion and interactions"],
  },
  {
    title: "React Development",
    Icon: CodeXml,
    text: "Clean, scalable Next.js and React builds your team can extend with confidence.",
    points: ["Reusable components", "Tailwind CSS styling", "Performance tuned"],
  },
  {
    title: "Responsive Design",
    Icon: Smartphone,
    text: "Every page adapts cleanly to phones, tablets and wide desktops.",
    points: ["Mobile-first approach", "Cross-browser testing", "Touch-friendly UI"],
  },
  {
    title: "SEO Optimization",
    Icon: Search,
    text: "Semantic structure and fast pages that help you get found in search.",
    points: ["Technical SEO setup", "Meta and schema markup", "Core Web Vitals"],
  },
  {
    title: "Launch & Deployment",
    Icon: Rocket,
    text: "We take your site from finished design to live, secure and monitored.",
    points: ["Hosting setup", "Domain and SSL", "Analytics integration"],
  },
  {
    title: "Support & Maintenance",
    Icon: Headphones,
    text: "Ongoing updates and quick help so your site keeps running smoothly.",
    points: ["Bug fixes", "Content updates", "Priority response"],
  },
];

const steps = [
  { title: "Discover", text: "We learn your goals, audience and what success looks like." },
  { title: "Design", text: "Wireframes and visuals you can review and refine with us." },
  { title: "Develop", text: "Clean, responsive code built on a reusable component system." },
  { title: "Launch", text: "Testing, deployment and handover, with support after go-live." },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most template-based projects launch in 1 to 3 weeks. Fully custom builds usually take 4 to 8 weeks, depending on scope.",
  },
  {
    q: "Can you customize one of your existing demos?",
    a: "Yes. Starting from a demo is the fastest route. We adjust the layout, colors, content and components to fit your brand.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes a support window, and ongoing maintenance plans are available.",
  },
  {
    q: "What technologies do you use?",
    a: "Next.js, React, TypeScript and Tailwind CSS, with HTML/SCSS options for static sites.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell
      badge="Services"
      title="Everything you need to launch with confidence"
      subtitle="From design to deployment, we handle the details so you can focus on your business."
    >
      {/* Services grid */}
      <section id="services" className="px-4 py-16 sm:px-6 lg:px-[72px]">
        <ul className="mx-auto grid max-w-[1800px] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, text, Icon, points }, i) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-[36px] bg-white p-8 shadow-[0_10px_40px_rgba(185,128,108,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(120,90,160,0.18)] sm:p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[150px] font-black leading-none text-[#f3ece8] transition-colors duration-300 group-hover:text-[#ece3f2]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="relative grid h-20 w-20 place-items-center rounded-[22px] bg-[#f4f5f7] text-[#2f2523] ring-1 ring-black/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#e8b8a5] group-hover:text-white group-hover:shadow-[0_14px_30px_rgba(232,184,165,0.55)]">
                <Icon size={34} strokeWidth={1.5} />
              </span>

              <h2 className="relative mt-10 font-display text-[28px] font-bold leading-tight text-[#2f2523]">
                {title}
              </h2>
              <p className="relative mt-3 text-[17px] font-medium leading-relaxed text-[#5a4f4b]">
                {text}
              </p>

              <ul className="relative mt-6 space-y-2.5">
                {points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 text-[15px] font-semibold text-[#4a3b38]"
                  >
                    <Check size={17} className="shrink-0 text-[#9cc8b4]" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section className="px-4 py-16 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
              How we work
            </span>
            <h2 className="mt-6 font-display text-[clamp(36px,4.8vw,72px)] font-black leading-[1.08] tracking-tight text-[#2b2523]">
              A simple, clear process
            </h2>
          </div>

          <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-[32px] border border-white/80 bg-[#fffaf6]/70 p-8 shadow-[0_8px_30px_rgba(185,128,108,0.06)]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#e8b8a5] text-[16px] font-extrabold text-white shadow-[0_8px_20px_rgba(232,184,165,0.5)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-[26px] font-bold text-[#2f2523]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#5a4f4b]">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-[clamp(32px,4vw,56px)] font-black leading-[1.1] tracking-tight text-[#2b2523]">
            Frequently asked questions
          </h2>

          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-[28px] bg-white px-7 py-5 shadow-[0_8px_30px_rgba(185,128,108,0.08)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold text-[#2f2523] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    size={22}
                    className="shrink-0 text-[#c98f79] transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-[#5a4f4b]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 pt-8 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-[1300px] rounded-[40px] bg-gradient-to-b from-[#dc9d87] to-[#e8b8a5] px-6 py-16 text-center shadow-[0_30px_80px_rgba(185,128,108,0.35)] sm:px-12 sm:py-20">
          <h2 className="text-[clamp(30px,4vw,56px)] font-extrabold leading-tight tracking-tight text-white">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-white/90">
            Tell us what you&rsquo;re building and we&rsquo;ll get back to you within one business day.
          </p>
          <Link
            href="/pricing"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[17px] font-bold text-[#7a5249] shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            Get started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}