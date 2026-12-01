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
  { title: "Discover", text: "We learn your goals, audience and constraints." },
  { title: "Plan", text: "We agree on scope, timeline and deliverables." },
  { title: "Build", text: "We work in stages and share progress for feedback." },
  { title: "Deliver", text: "Testing, handover and support after go-live." },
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
        <section className="px-4 pb-10 pt-12 sm:px-6 lg:px-[72px] lg:pt-20">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-[#c98f79] hover:text-[#7a5249]"
            >
              <ArrowLeft size={18} /> All services
            </Link>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
              <span className="grid h-24 w-24 shrink-0 place-items-center rounded-[28px] bg-[#e8b8a5] text-white shadow-[0_14px_30px_rgba(232,184,165,0.55)]">
                <Icon size={44} strokeWidth={1.5} />
              </span>
              <div>
                <span className="inline-flex rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                  Service
                </span>
                <h1 className="mt-4 font-display text-[clamp(38px,5.4vw,80px)] font-black leading-[1.05] tracking-tight text-[#2b2523]">
                  {title}
                </h1>
              </div>
            </div>

            <p className="mt-8 max-w-3xl text-[20px] font-medium leading-relaxed text-[#5a4f4b]">
              {text}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="px-4 pb-20 pt-6 sm:px-6 lg:px-[72px]">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            {/* Main column */}
            <div className="space-y-16">
              {/* Overview */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#2b2523]">
                  Overview
                </h2>
                <div className="mt-5 space-y-4 text-[18px] font-medium leading-[1.8] text-[#4a3b38]">
                  {overview.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* What's included */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#2b2523]">
                  What&rsquo;s included
                </h2>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                  {includes.map((item, i) => (
                    <li
                      key={item.title}
                      className="group relative overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_10px_40px_rgba(185,128,108,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(185,128,108,0.18)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-4 -right-1 select-none font-display text-[100px] font-black leading-none text-[#f3ece8]"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="relative font-display text-[22px] font-bold text-[#2f2523]">
                        {item.title}
                      </h3>
                      <p className="relative mt-2 text-[16px] font-medium leading-relaxed text-[#5a4f4b]">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#2b2523]">
                  How it works
                </h2>
                <ol className="mt-6 space-y-4">
                  {defaultProcess.map((s, i) => (
                    <li
                      key={s.title}
                      className="flex items-start gap-5 rounded-[28px] border border-white/80 bg-[#fffaf6]/80 p-6 shadow-[0_8px_30px_rgba(185,128,108,0.06)]"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e8b8a5] text-[15px] font-extrabold text-white shadow-[0_8px_20px_rgba(232,184,165,0.5)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[22px] font-bold text-[#2f2523]">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-[16px] font-medium text-[#5a4f4b]">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Deliverables + tech */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[28px] bg-white p-7 shadow-[0_10px_40px_rgba(185,128,108,0.08)]">
                  <h3 className="font-display text-[24px] font-bold text-[#2f2523]">
                    What you get
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-[16px] font-semibold text-[#4a3b38]">
                        <Check size={18} className="shrink-0 text-[#9cc8b4]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[28px] bg-white p-7 shadow-[0_10px_40px_rgba(185,128,108,0.08)]">
                  <h3 className="font-display text-[24px] font-bold text-[#2f2523]">
                    Tools &amp; tech
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[#ecdcd3] bg-[#fffaf6] px-4 py-2 text-[14px] font-bold text-[#4a3b38]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] font-extrabold text-[#2b2523]">
                  Common questions
                </h2>
                <div className="mt-6 space-y-4">
                  {faqs.map((f) => (
                    <details
                      key={f.q}
                      className="group rounded-[24px] bg-white px-7 py-5 shadow-[0_8px_30px_rgba(185,128,108,0.08)]"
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
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-[32px] bg-[#3a2c28] p-8 text-white shadow-[0_30px_80px_rgba(58,44,40,0.35)]">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#e8b8a5]">
                  Quick facts
                </p>

                <dl className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <Wallet size={22} className="mt-0.5 shrink-0 text-[#e8b8a5]" />
                    <div>
                      <dt className="text-[13px] font-semibold text-[#b8a59d]">Starting at</dt>
                      <dd className="font-display text-[26px] font-bold">{price}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock size={22} className="mt-0.5 shrink-0 text-[#e8b8a5]" />
                    <div>
                      <dt className="text-[13px] font-semibold text-[#b8a59d]">Typical timeline</dt>
                      <dd className="text-[18px] font-bold">{timeline}</dd>
                    </div>
                  </div>
                </dl>

                <Link
                  href="/contact"
                  className="mt-8 flex items-center justify-center gap-2 rounded-full bg-[#e8b8a5] px-6 py-4 text-[16px] font-bold text-[#3a2c28] transition-all hover:-translate-y-0.5 hover:bg-[#f0c8b8]"
                >
                  Request a quote <ArrowRight size={18} />
                </Link>
                <a
                  href="mailto:hello@designhub.com"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[15px] font-bold text-white/90 transition-colors hover:bg-white/10"
                >
                  <Mail size={17} /> hello@designhub.com
                </a>

                <p className="mt-6 text-[13px] leading-relaxed text-[#b8a59d]">
                  Prices are starting points. Final cost depends on scope.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Related */}
        <section className="px-4 pb-24 sm:px-6 lg:px-[72px]">
          <div className="mx-auto max-w-[1800px]">
            <h2 className="font-display text-[clamp(28px,3.4vw,44px)] font-black text-[#2b2523]">
              Other services
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map(({ slug: s, href, title: t, text: tx, Icon: I }) => (
                <li key={s}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-[28px] bg-white p-7 shadow-[0_10px_40px_rgba(185,128,108,0.10)] transition-all duration-300 hover:-translate-y-2"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#f4f5f7] text-[#2f2523] ring-1 ring-black/5 transition-all duration-300 group-hover:bg-[#e8b8a5] group-hover:text-white">
                      <I size={26} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-6 font-display text-[22px] font-bold text-[#2f2523]">{t}</h3>
                    <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#5a4f4b]">{tx}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-bold text-[#c98f79] group-hover:text-[#7a5249]">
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
