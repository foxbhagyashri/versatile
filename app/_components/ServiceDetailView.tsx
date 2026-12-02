import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  Plus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import { serviceCards } from "./serviceCards";

const defaultProcess = [
  { title: "Discover", text: "We audit your goals, target audience and current channels." },
  { title: "Strategy", text: "We map out campaigns, messaging templates and tracking." },
  { title: "Launch", text: "We configure, verify and roll out your campaigns live." },
  { title: "Optimize", text: "Ongoing testing, reporting and performance scaling." },
];

export type ServiceDetailProps = {
  slug: string;
  title: string;
  text: string;
  Icon: LucideIcon;
  overview: string[];
  includes: { title: string; text: string }[];
  deliverables: string[];
  tech: string[];
  timeline: string;
  price: string;
  faqs: { q: string; a: string }[];
};

export default function ServiceDetailView({
  slug,
  title,
  text,
  Icon,
  overview,
  includes,
  deliverables,
  tech,
  timeline,
  price,
  faqs,
}: ServiceDetailProps) {
  const related = serviceCards.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="px-4 pb-6 pt-8 sm:px-6 lg:px-[72px] lg:pt-12">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-[#eb0205] hover:text-[#001e5e]"
            >
              <ArrowLeft size={18} /> All services
            </Link>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
              <span className="grid h-24 w-24 shrink-0 place-items-center rounded-[28px] bg-[#eb0205] text-white shadow-[0_14px_30px_rgba(235,2,5,0.35)]">
                <Icon size={44} strokeWidth={1.5} />
              </span>
              <div>
                <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/80 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                  Service
                </span>
                <h1 className="mt-4 font-display text-[clamp(38px,5.4vw,80px)] font-black leading-[1.05] tracking-tight text-[#001e5e]">
                  {title}
                </h1>
              </div>
            </div>

            <p className="mt-8 max-w-3xl text-[20px] font-medium leading-relaxed text-[#4a5878]">
              {text}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="px-4 pb-12 pt-4 sm:px-6 lg:px-[72px]">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            {/* Main column */}
            <div className="space-y-16">
              {/* Overview */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#001e5e]">
                  Overview
                </h2>
                <div className="mt-5 space-y-4 text-[18px] font-medium leading-[1.8] text-[#4a5878]">
                  {overview.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* What's included */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#001e5e]">
                  What&rsquo;s included
                </h2>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                  {includes.map((item, i) => (
                    <li
                      key={item.title}
                      className="group relative overflow-hidden rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_24px_60px_rgba(0,30,94,0.16)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-4 -right-1 select-none font-display text-[100px] font-black leading-none text-[#eef2fb] transition-colors group-hover:text-[#fde8e8]"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="relative font-display text-[22px] font-bold text-[#001e5e]">
                        {item.title}
                      </h3>
                      <p className="relative mt-2 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#001e5e]">
                  How it works
                </h2>
                <ol className="mt-6 space-y-4">
                  {defaultProcess.map((s, i) => (
                    <li
                      key={s.title}
                      className="flex items-start gap-5 rounded-[28px] border border-[#dce4f5] bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,30,94,0.06)]"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#eb0205] text-[15px] font-extrabold text-white shadow-[0_8px_20px_rgba(235,2,5,0.3)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[22px] font-bold text-[#001e5e]">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-[16px] font-medium text-[#4a5878]">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Deliverables + tech */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)]">
                  <h3 className="font-display text-[24px] font-bold text-[#001e5e]">
                    What you get
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-[16px] font-semibold text-[#001e5e]">
                        <Check size={18} className="shrink-0 text-[#eb0205]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)]">
                  <h3 className="font-display text-[24px] font-bold text-[#001e5e]">
                    Tools &amp; tech
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[#dce4f5] bg-[#f5f8ff] px-4 py-2 text-[14px] font-bold text-[#001e5e]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#001e5e]">
                  Common questions
                </h2>
                <div className="mt-6 space-y-4">
                  {faqs.map((f) => (
                    <details
                      key={f.q}
                      className="group rounded-[24px] border border-[#dce4f5] bg-white px-7 py-5 shadow-[0_8px_30px_rgba(0,30,94,0.08)]"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold text-[#001e5e] [&::-webkit-details-marker]:hidden">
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
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-[32px] bg-[#001e5e] p-8 text-white shadow-[0_30px_80px_rgba(0,30,94,0.32)]">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                  Quick facts
                </p>

                <dl className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <Wallet size={22} className="mt-0.5 shrink-0 text-[#eb0205]" />
                    <div>
                      <dt className="text-[13px] font-semibold text-[#b8c7e6]">Starting at</dt>
                      <dd className="font-display text-[26px] font-bold">{price}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock size={22} className="mt-0.5 shrink-0 text-[#eb0205]" />
                    <div>
                      <dt className="text-[13px] font-semibold text-[#b8c7e6]">Typical timeline</dt>
                      <dd className="text-[18px] font-bold">{timeline}</dd>
                    </div>
                  </div>
                </dl>

                <Link
                  href="/contact"
                  className="mt-8 flex items-center justify-center gap-2 rounded-full bg-[#eb0205] px-6 py-4 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#c90204]"
                >
                  Request a quote <ArrowRight size={18} />
                </Link>
                <a
                  href="mailto:hello@designhub.com"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[15px] font-bold text-white/90 transition-colors hover:bg-white/10"
                >
                  <Mail size={17} /> hello@designhub.com
                </a>

                <p className="mt-6 text-[13px] leading-relaxed text-[#b8c7e6]">
                  Prices are starting points. Final cost depends on scope.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Related */}
        <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
          <div className="mx-auto max-w-[1800px]">
            <h2 className="font-display text-[clamp(28px,3.4vw,44px)] font-black text-[#001e5e]">
              Other services
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map(({ slug: s, href, title: t, text: tx, Icon: I }) => (
                <li key={s}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-[28px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-[#eb0205]/40"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                      <I size={26} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-6 font-display text-[22px] font-bold text-[#001e5e]">{t}</h3>
                    <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#4a5878]">{tx}</p>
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
