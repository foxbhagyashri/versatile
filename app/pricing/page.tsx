import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, Plus } from "lucide-react";
import PageShell from "../_components/PageShell";
import { serviceCards } from "../_components/serviceCards";

export const metadata: Metadata = {
    title: "Pricing – DesignHub",
    description:
        "Simple, transparent pricing for Social Media Marketing, SEO, Google Adwords, PPC Management, Bulk SMS, RCS SMS and Meta WhatsApp.",
    alternates: { canonical: "/pricing" },
};

type Plan = {
    name: string;
    price: string;
    note: string;
    description: string;
    features: string[];
    cta: string;
    popular?: boolean;
};

const plans: Plan[] = [
    {
        name: "Starter",
        price: "$1,200",
        note: "one-time project",
        description: "A polished, responsive site built from one of our demos and tailored to your brand.",
        features: [
            "Up to 5 pages",
            "Customized demo layout",
            "Fully responsive design",
            "Basic SEO setup",
            "2 rounds of revisions",
            "14 days of support",
        ],
        cta: "Get Starter",
    },
    {
        name: "Business",
        price: "$2,400",
        note: "one-time project",
        description: "A custom-designed Next.js website with a reusable component system, built to grow.",
        features: [
            "Up to 12 pages",
            "Custom UI design in Figma",
            "Next.js + Tailwind build",
            "Technical SEO and analytics",
            "CMS or API integration",
            "Launch and deployment",
            "30 days of priority support",
        ],
        cta: "Get Business",
        popular: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        note: "tailored to your scope",
        description: "Large or complex projects with custom features, integrations and ongoing collaboration.",
        features: [
            "Unlimited pages",
            "Custom design system",
            "Advanced integrations",
            "Dedicated project lead",
            "Monthly maintenance plan",
            "Priority response times",
        ],
        cta: "Talk to us",
    },
];

const faqs = [
    {
        q: "Are these prices fixed?",
        a: "They are starting points. The final cost depends on the number of pages, custom features and integrations. You always get a clear written quote before we begin.",
    },
    {
        q: "How does payment work?",
        a: "Most projects are paid in two or three milestones, for example a deposit up front, a payment mid-project and the balance at launch.",
    },
    {
        q: "What if I need something outside a plan?",
        a: "No problem. You can add individual services such as SEO, extra pages or maintenance, or we can build a custom quote.",
    },
    {
        q: "Is support included after launch?",
        a: "Every plan includes a support window. After that you can continue with a monthly maintenance plan, starting at $99 per month.",
    },
    {
        q: "Can I cancel or pause a project?",
        a: "Yes. You only pay for the work completed up to that point, and you keep everything delivered so far.",
    },
];

export default function Pricing() {
    return (
        <PageShell
            badge="Pricing"
            title="Simple pricing, no surprises"
            subtitle="Pick a plan that fits your project, or add individual services as you need them."
        >
            {/* Plans */}
            <section id="plans" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
                <ul className="mx-auto grid max-w-[1400px] items-stretch gap-6 lg:grid-cols-3">
                    {plans.map((plan) => {
                        const dark = plan.popular;
                        return (
                            <li
                                key={plan.name}
                                className={`relative flex flex-col rounded-[36px] p-8 sm:p-10 ${dark
                                    ? "bg-[#001e5e] text-white shadow-[0_30px_80px_rgba(0,30,94,0.32)] lg:-my-4"
                                    : "border border-[#dce4f5] bg-white text-[#001e5e] shadow-[0_10px_40px_rgba(0,30,94,0.08)]"
                                    }`}
                            >
                                {dark && (
                                    <span className="absolute right-8 top-0 -translate-y-1/2 rounded-full bg-[#eb0205] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-md">
                                        Most popular
                                    </span>
                                )}

                                <h2 className="font-display text-[28px] font-bold">{plan.name}</h2>
                                <p
                                    className={`mt-3 text-[16px] font-medium leading-relaxed ${dark ? "text-[#c8d5ef]" : "text-[#4a5878]"
                                        }`}
                                >
                                    {plan.description}
                                </p>

                                <p className="mt-8 flex items-end gap-2">
                                    <span className="font-display text-[52px] font-black leading-none">
                                        {plan.price}
                                    </span>
                                    <span
                                        className={`pb-1.5 text-[14px] font-semibold ${dark ? "text-[#b8c7e6]" : "text-[#64748b]"
                                            }`}
                                    >
                                        {plan.note}
                                    </span>
                                </p>

                                <ul className="mt-8 space-y-3.5">
                                    {plan.features.map((f) => (
                                        <li
                                            key={f}
                                            className={`flex items-center gap-3 text-[16px] font-semibold ${dark ? "text-white/95" : "text-[#001e5e]"
                                                }`}
                                        >
                                            <Check
                                                size={18}
                                                className={`shrink-0 ${dark ? "text-[#eb0205]" : "text-[#eb0205]"}`}
                                            />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className={`mt-10 flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[16px] font-bold transition-all hover:-translate-y-0.5 ${dark
                                        ? "bg-[#eb0205] text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] hover:bg-[#c90204]"
                                        : "border border-[#dce4f5] bg-[#f5f8ff] text-[#001e5e] hover:border-[#001e5e] hover:bg-[#eef2fb]"
                                        }`}
                                >
                                    {plan.cta} <ArrowRight size={18} />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </section>

            {/* Individual services */}
            <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
                <div className="mx-auto max-w-[1400px]">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/80 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                            À la carte
                        </span>
                        <h2 className="mt-6 font-display text-[clamp(32px,4.4vw,46px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
                            Need just one service?
                        </h2>
                        <p className="mt-4 text-[18px] font-medium text-[#4a5878]">
                            Every service can be booked on its own. Open one to see what is included.
                        </p>
                    </div>

                    <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {serviceCards.map(({ slug, href, title, Icon, price, timeline }) => (
                            <li key={slug}>
                                <Link
                                    href={href}
                                    className="group flex h-full items-center gap-5 rounded-[28px] border border-[#dce4f5] bg-white p-6 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_24px_60px_rgba(0,30,94,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eb0205]"
                                >
                                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                                        <Icon size={28} strokeWidth={1.5} />
                                    </span>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-display text-[20px] font-bold leading-tight text-[#001e5e]">
                                            {title}
                                        </h3>
                                        <p className="mt-1 text-[17px] font-extrabold text-[#eb0205]">{price}</p>
                                        <p className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-[#64748b]">
                                            <Clock size={14} /> {timeline}
                                        </p>
                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        className="shrink-0 text-[#eb0205] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* FAQ */}
            <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-center font-display text-[clamp(32px,4vw,46px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
                        Pricing questions
                    </h2>

                    <div className="mt-10 space-y-4">
                        {faqs.map((f) => (
                            <details
                                key={f.q}
                                className="group rounded-[28px] border border-[#dce4f5] bg-white px-7 py-5 shadow-[0_8px_30px_rgba(0,30,94,0.08)]"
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
            </section>

            {/* CTA */}
            <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
                <div className="mx-auto max-w-[1300px] rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-16 text-center shadow-[0_30px_80px_rgba(0,30,94,0.32)] sm:px-12 sm:py-20">
                    <h2 className="text-[clamp(30px,4vw,56px)] font-extrabold leading-tight tracking-tight text-white">
                        Not sure which plan fits?
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-[#c8d5ef]">
                        Tell us about your project and we&rsquo;ll recommend the right option within one business day.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
                    >
                        Request a quote <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </PageShell>
    );
}