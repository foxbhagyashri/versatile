"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";

const columns = [
    {
        title: "Explore",
        links: [
            { label: "Home", href: "/" },
            { label: "Demos", href: "#demos" },
            { label: "Features", href: "#features" },
            { label: "Why DesignHub", href: "#why" },
            { label: "Pricing", href: "#pricing" },
            { label: "Blog", href: "#blog" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Components", href: "#components" },
            { label: "Documentation", href: "#" },
            { label: "Changelog", href: "#" },
            { label: "Support", href: "#" },
        ],
    },
];

const socials = ["Instagram", "X", "LinkedIn", "Dribbble"];

function Logo() {
    return (
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
            <path
                d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z"
                fill="#e9b9a6"
            />
            <path d="M24 24 L28 28 L24 44 L20 28 Z" fill="#9cc8b4" />
        </svg>
    );
}

export default function Footer() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        // TODO: send `email` to your newsletter API here
        setSent(true);
        setEmail("");
    };

    return (
        <footer className="px-4 pb-6 pt-10 sm:px-6 lg:px-[72px]">
            <div className="relative mx-auto max-w-[1800px] overflow-hidden rounded-[40px] bg-[#3a2c28] px-6 py-14 text-[#f3e6df] shadow-[0_30px_80px_rgba(58,44,40,0.35)] sm:px-12 sm:py-20">
                {/* Decorative glow */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#e8b8a5]/15 blur-3xl"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#9cc8b4]/10 blur-3xl"
                />

                <div className="relative grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                    {/* Left: brand + newsletter */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3" aria-label="DesignHub home">
                            <span className="grid h-[52px] w-[52px] place-items-center rounded-2xl bg-white">
                                <Logo />
                            </span>
                            <span className="text-[28px] font-extrabold tracking-tight text-white">
                                DesignHub
                            </span>
                        </Link>

                        <h2 className="mt-8 font-display text-[clamp(30px,3.6vw,52px)] font-extrabold leading-[1.1] tracking-tight text-white">
                            Ready to launch your next website?
                        </h2>
                        <p className="mt-4 max-w-md text-[17px] font-medium leading-relaxed text-[#d9c7bf]">
                            Get new templates, updates and tips straight to your inbox. No spam.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 flex max-w-md items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 focus-within:ring-[#e8b8a5]"
                        >
                            <label htmlFor="footer-email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="footer-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setSent(false);
                                }}
                                placeholder="you@example.com"
                                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[16px] font-medium text-white placeholder:text-[#b8a59d] outline-none"
                            />
                            <button
                                type="submit"
                                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e8b8a5] px-5 py-2.5 text-[15px] font-bold text-[#3a2c28] transition-colors hover:bg-[#f0c8b8]"
                            >
                                Subscribe <Send size={16} />
                            </button>
                        </form>
                        <p
                            aria-live="polite"
                            className={`mt-3 text-sm font-semibold text-[#9cc8b4] transition-opacity ${sent ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            Thanks! You&rsquo;re on the list.
                        </p>
                    </div>

                    {/* Right: link columns + contact */}
                    <div className="grid gap-10 sm:grid-cols-3">
                        {columns.map((col) => (
                            <div key={col.title}>
                                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#e8b8a5]">
                                    {col.title}
                                </h3>
                                <ul className="mt-5 space-y-3">
                                    {col.links.map((l) => (
                                        <li key={l.label}>
                                            <Link
                                                href={l.href}
                                                className="group inline-flex items-center gap-1 text-[16px] font-semibold text-[#f3e6df] transition-colors hover:text-white"
                                            >
                                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                                    {l.label}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        <div>
                            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#e8b8a5]">
                                Contact
                            </h3>
                            <ul className="mt-5 space-y-4 text-[16px] font-medium text-[#d9c7bf]">
                                <li className="flex items-start gap-3">
                                    <Mail size={18} className="mt-1 shrink-0 text-[#e8b8a5]" />
                                    <a href="mailto:hello@designhub.com" className="hover:text-white">
                                        hello@designhub.com
                                    </a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Phone size={18} className="mt-1 shrink-0 text-[#e8b8a5]" />
                                    <a href="tel:+910000000000" className="hover:text-white">
                                        +91 00000 00000
                                    </a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <MapPin size={18} className="mt-1 shrink-0 text-[#e8b8a5]" />
                                    <span>Your City, India</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Socials */}
                <div className="relative mt-14 flex flex-wrap gap-3 border-t border-white/10 pt-8">
                    {socials.map((s) => (
                        <a
                            key={s}
                            href="#"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[14px] font-bold text-[#f3e6df] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e8b8a5] hover:bg-[#e8b8a5] hover:text-[#3a2c28]"
                        >
                            {s} <ArrowUpRight size={15} />
                        </a>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="relative mt-8 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <p className="text-[14px] font-medium text-[#b8a59d]">
                        &copy; {new Date().getFullYear()} DesignHub. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6 text-[14px] font-semibold text-[#d9c7bf]">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms</Link>
                        <button
                            type="button"
                            aria-label="Back to top"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="grid h-11 w-11 place-items-center rounded-full bg-[#e8b8a5] text-[#3a2c28] transition-transform duration-200 hover:-translate-y-1"
                        >
                            <ArrowUp size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}