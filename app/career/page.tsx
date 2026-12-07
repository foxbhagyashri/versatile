import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Layers,
  MapPin,
  TrendingUp,
} from "lucide-react";
import PageShell from "../_components/PageShell";
import CareerJobs from "./CareerJobs";

export const metadata: Metadata = {
  title: "Careers in Pune | Join Versatile Advertising",
  description:
    "Explore digital marketing, SEO, PPC, graphic design, and web development careers at Versatile Advertising in Akurdi, PCMC, Pune.",
  alternates: { canonical: "/career" },
  openGraph: {
    title: "Careers at Versatile Advertising – Akurdi, Pune",
    description:
      "Build real client growth alongside SEO, Google Ads, Social Media, Design, and Development specialists in Akurdi, Pune.",
    url: "/career",
    type: "website",
  },
};

const perks = [
  {
    title: "Real Client Impact",
    Icon: TrendingUp,
    text: "Work on live lead-generation campaigns for 200+ businesses across Pune, PCMC, and India.",
  },
  {
    title: "All-In-House Team",
    Icon: Layers,
    text: "Collaborate directly with SEO, PPC, social media, design, and web development specialists under one roof.",
  },
  {
    title: "Akurdi, PCMC Office",
    Icon: MapPin,
    text: "Conveniently located in Akurdi with face-to-face mentorship, transparent reviews, and zero agency politics.",
  },
  {
    title: "9+ Years of Mentorship",
    Icon: Award,
    text: "Learn practical, ROI-focused digital marketing frameworks that accelerate your career growth.",
  },
];

const hiringSteps = [
  {
    title: "Application Review",
    text: "Share your profile and past work — we review every application in-house.",
  },
  {
    title: "Skill Chat",
    text: "A practical conversation around real campaigns, problem-solving, and tools.",
  },
  {
    title: "Meet the Team",
    text: "Visit our Akurdi office (or join a call) to align on role expectations and join.",
  },
];

export default function CareerPage() {
  return (
    <PageShell
      badge="Careers • Akurdi, Pune"
      title="Build growth engines with Versatile Advertising"
      subtitle="Join our in-house team of SEO, Paid Ads, Social Media, Design, and Web specialists helping Pune businesses get real leads."
    >
      {/* Why join us */}
      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px]">
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {perks.map(({ title, text, Icon }) => (
              <li
                key={title}
                className="group rounded-[32px] border border-[#dce4f5] bg-white p-8 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40"
              >
                <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                  <Icon size={28} strokeWidth={1.6} />
                </span>
                <h2 className="mt-6 font-display text-[24px] font-bold text-[#001e5e]">
                  {title}
                </h2>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Jobs & Application Form */}
      <CareerJobs />

      {/* Hiring Process */}
      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
              Hiring Process
            </span>
            <h2 className="mt-4 font-display text-[clamp(30px,4vw,52px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
              Simple, transparent hiring
            </h2>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {hiringSteps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-[28px] border border-[#dce4f5] bg-white/90 p-7 shadow-[0_8px_30px_rgba(0,30,94,0.06)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#eb0205] text-[15px] font-extrabold text-white shadow-[0_8px_20px_rgba(235,2,5,0.3)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-[22px] font-bold text-[#001e5e]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-[1300px] rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-14 text-center shadow-[0_30px_80px_rgba(0,30,94,0.32)] sm:px-12 sm:py-16">
          <h2 className="text-[clamp(28px,4vw,52px)] font-extrabold leading-tight tracking-tight text-white">
            Have questions about a role?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-[#c8d5ef]">
            Reach out to our Akurdi team directly and we&rsquo;ll be happy to chat.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
