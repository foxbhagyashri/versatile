import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    Code2,
    HeartHandshake,
    Rocket,
    Sparkles,
    Target,
    type LucideIcon,
} from "lucide-react";



export const metadata: Metadata = {
    title: "About Us – DesignHub",
    description:
        "Learn about DesignHub, the team behind premium React and HTML website templates.",
};

const stats = [
    { value: "6+", label: "Launch-ready demos" },
    { value: "90+", label: "Inner pages" },
    { value: "10", label: "Homepage layouts" },
    { value: "24/7", label: "Dedicated support" },
];

type Value = { title: string; text: string; Icon: LucideIcon };

const values: Value[] = [
    {
        title: "Craft over speed",
        Icon: Code2,
        text: "Clean, readable code and careful details, so your team can build on our work without fighting it.",
    },
    {
        title: "Design with purpose",
        Icon: Target,
        text: "Every layout is built to guide visitors toward action, not just to look good in a screenshot.",
    },
    {
        title: "Built to launch",
        Icon: Rocket,
        text: "Fast, responsive and SEO-ready from day one, so you can ship in days instead of months.",
    },
    {
        title: "People first",
        Icon: HeartHandshake,
        text: "Clear documentation and friendly support, because a great template should feel easy to use.",
    },
];

const team = [
    { name: "Aarav Mehta", role: "Founder & Lead Developer", tone: "bg-[#e8b8a5]" },
    { name: "Isha Kapoor", role: "Head of Design", tone: "bg-[#9cc8b4]" },
    { name: "Rohan Verma", role: "Frontend Engineer", tone: "bg-[#c9c3f0]" },
    { name: "Neha Singh", role: "Customer Success", tone: "bg-[#f3d58f]" },
];

const timeline = [
    { year: "2022", text: "DesignHub starts as a small collection of HTML templates." },
    { year: "2023", text: "We move to React and Next.js and launch our first motion-driven demos." },
    { year: "2024", text: "The library grows past 90 inner pages with a shared design system." },
    { year: "2026", text: "Thousands of builders now launch their sites with DesignHub." },
];

export default function AboutPage() {
    return (
        <>

            <main>
                {/* Hero */}
                <section className="px-4 pb-16 pt-16 sm:px-6 lg:px-[72px] lg:pt-24">
                    <div className="mx-auto max-w-[1800px]">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#ecdcd3] bg-white/60 px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#5a4a46]">
                            <Sparkles size={16} className="text-[#e8b8a5]" />
                            About DesignHub
                        </span>

                        <h1 className="mt-8 max-w-5xl font-display text-[clamp(44px,6.2vw,100px)] font-black leading-[1.04] tracking-tight text-[#2b2523]">
                            We build templates that make launching{" "}
                            <span className="text-[#e8b8a5]">feel effortless.</span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-[19px] font-medium leading-[1.75] text-[#5a4f4b]">
                            DesignHub is a small team of designers and developers creating
                            premium React and HTML website templates for startups, agencies
                            and growing businesses.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="/#demos"
                                className="inline-flex items-center gap-2 rounded-full bg-[#e8b8a5] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(232,184,165,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfa690]"
                            >
                                Explore demos <ArrowRight size={18} />
                            </Link>
                            <Link
                                href="#team"
                                className="inline-flex items-center rounded-full border border-[#e3cfc4] bg-white/60 px-8 py-4 text-[17px] font-bold text-[#4a3b38] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                            >
                                Meet the team
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="px-4 sm:px-6 lg:px-[72px]">
                    <ul className="mx-auto grid max-w-[1800px] grid-cols-2 gap-4 rounded-[36px] bg-white p-6 shadow-[0_10px_40px_rgba(185,128,108,0.10)] sm:p-10 lg:grid-cols-4">
                        {stats.map((s) => (
                            <li key={s.label} className="p-4 text-center">
                                <strong className="block font-display text-[clamp(38px,4.4vw,64px)] font-black leading-none text-[#2b2523]">
                                    {s.value}
                                </strong>
                                <span className="mt-3 block text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#8a7a76]">
                                    {s.label}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Story */}
                <section className="px-4 py-24 sm:px-6 lg:px-[72px]">
                    <div className="mx-auto grid max-w-[1800px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <span className="inline-flex rounded-full border border-[#e8d8cf] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                                Our Story
                            </span>
                            <h2 className="mt-6 font-display text-[clamp(36px,4.4vw,68px)] font-extrabold leading-[1.08] tracking-tight text-[#2b2523]">
                                From a side project to a template studio.
                            </h2>
                            <p className="mt-6 max-w-lg text-[18px] font-medium leading-[1.75] text-[#5a4f4b]">
                                We got tired of templates that looked great in demos but were
                                painful to customize. So we set out to build ones we would
                                actually want to use ourselves.
                            </p>
                        </div>

                        <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[27px] before:top-4 before:w-px before:bg-[#e5d6cd]">
                            {timeline.map((t) => (
                                <li
                                    key={t.year}
                                    className="relative flex items-start gap-6 rounded-[28px] border border-white/80 bg-[#fffaf6]/70 p-6 shadow-[0_8px_30px_rgba(185,128,108,0.06)] sm:p-8"
                                >
                                    <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#e8b8a5] text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(232,184,165,0.5)]">
                                        {t.year.slice(2)}
                                    </span>
                                    <div>
                                        <h3 className="font-display text-[26px] font-bold text-[#2f2523]">
                                            {t.year}
                                        </h3>
                                        <p className="mt-2 text-[17px] font-medium leading-relaxed text-[#5a4f4b]">
                                            {t.text}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Values */}
                <section className="px-4 py-24 sm:px-6 lg:px-[72px]">
                    <div className="mx-auto max-w-[1800px]">
                        <div className="mx-auto max-w-3xl text-center">
                            <span className="inline-flex rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                                What we believe
                            </span>
                            <h2 className="mt-6 font-display text-[clamp(36px,4.8vw,72px)] font-black leading-[1.08] tracking-tight text-[#2b2523]">
                                Values behind every pixel
                            </h2>
                        </div>

                        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {values.map(({ title, text, Icon }) => (
                                <li
                                    key={title}
                                    className="group rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(185,128,108,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(120,90,160,0.18)]"
                                >
                                    <span className="grid h-16 w-16 place-items-center rounded-[20px] bg-[#f4f5f7] text-[#2f2523] ring-1 ring-black/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#9cc8b4] group-hover:text-white">
                                        <Icon size={30} strokeWidth={1.5} />
                                    </span>
                                    <h3 className="mt-8 font-display text-[26px] font-bold leading-tight text-[#2f2523]">
                                        {title}
                                    </h3>
                                    <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#5a4f4b]">
                                        {text}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Team */}
                <section id="team" className="px-4 py-24 sm:px-6 lg:px-[72px]">
                    <div className="mx-auto max-w-[1800px]">
                        <div className="mx-auto max-w-3xl text-center">
                            <span className="inline-flex rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                                The Team
                            </span>
                            <h2 className="mt-6 font-display text-[clamp(36px,4.8vw,72px)] font-black leading-[1.08] tracking-tight text-[#2b2523]">
                                The people behind DesignHub
                            </h2>
                        </div>

                        <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                            {team.map((m) => (
                                <li
                                    key={m.name}
                                    className="group overflow-hidden rounded-[32px] bg-white shadow-[0_10px_40px_rgba(185,128,108,0.10)] transition-all duration-300 hover:-translate-y-2"
                                >
                                    {/* Replace this block with <Image> once you have photos */}
                                    <div
                                        className={`grid aspect-[4/3] place-items-center ${m.tone} transition-transform duration-500`}
                                    >
                                        <span className="font-display text-[64px] font-black text-white/90">
                                            {m.name
                                                .split(" ")
                                                .map((w) => w[0])
                                                .join("")}
                                        </span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-display text-[24px] font-bold text-[#2f2523]">
                                            {m.name}
                                        </h3>
                                        <p className="mt-1 text-[15px] font-semibold text-[#8a7a76]">
                                            {m.role}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-4 pb-24 sm:px-6 lg:px-[72px]">
                    <div className="relative mx-auto max-w-[1300px] overflow-hidden rounded-[40px] bg-gradient-to-b from-[#dc9d87] to-[#e8b8a5] px-6 py-16 text-center shadow-[0_30px_80px_rgba(185,128,108,0.35)] sm:px-12 sm:py-20">
                        <h2 className="font-sans text-[clamp(30px,4vw,56px)] font-extrabold leading-tight tracking-tight text-white">
                            Ready to build something great?
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-white/90">
                            Pick a demo, make it yours, and launch in days.
                        </p>
                        <Link
                            href="/#pricing"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[17px] font-bold text-[#7a5249] shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                        >
                            View pricing <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>
            </main>


        </>
    );
}