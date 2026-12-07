"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
} from "lucide-react";

type Job = {
  id: string;
  title: string;
  department: "Marketing" | "Paid Ads" | "Design & Video" | "Development";
  type: string;
  location: string;
  experience: string;
  summary: string;
  skills: string[];
};

const jobs: Job[] = [
  {
    id: "seo-specialist",
    title: "SEO Executive / Specialist",
    department: "Marketing",
    type: "Full-time",
    location: "Akurdi, Pune",
    experience: "1 – 3 years",
    summary:
      "Own technical audits, on-page optimisation, local Google Business Profile growth, and AI-ready content structure for Pune & India-wide clients.",
    skills: ["On-Page & Technical SEO", "Google Search Console", "Local GEO & AEO", "GA4"],
  },
  {
    id: "social-media-strategist",
    title: "Social Media & Content Strategist",
    department: "Marketing",
    type: "Full-time",
    location: "Akurdi, Pune",
    experience: "1 – 3 years",
    summary:
      "Plan monthly content calendars, write high-converting hooks for reels and carousels, and build lead-driven Instagram, Facebook, and LinkedIn campaigns.",
    skills: ["Content Strategy", "Reels & Copywriting", "Meta Business Suite", "SMO"],
  },
  {
    id: "ppc-specialist",
    title: "Google Ads & PPC Specialist",
    department: "Paid Ads",
    type: "Full-time",
    location: "Akurdi, Pune",
    experience: "1 – 3 years",
    summary:
      "Manage Google Search, Display, and Meta lead-gen campaigns with tight negative-keyword hygiene, conversion tracking, and CPL optimisation.",
    skills: ["Google Ads", "Meta Ads Manager", "Tag Manager", "Conversion Tracking"],
  },
  {
    id: "graphic-video-designer",
    title: "Graphic Designer & Video Editor",
    department: "Design & Video",
    type: "Full-time",
    location: "Akurdi, Pune",
    experience: "1 – 3 years",
    summary:
      "Create scroll-stopping ad creatives, brand identities, social reels, motion graphics, and print collateral for diverse PCMC & Pune businesses.",
    skills: ["Photoshop / Illustrator", "Premiere Pro / Reels", "Ad Creatives", "Branding"],
  },
  {
    id: "web-developer",
    title: "WordPress & Frontend Developer",
    department: "Development",
    type: "Full-time",
    location: "Akurdi, Pune",
    experience: "1 – 3 years",
    summary:
      "Build fast, SEO-ready websites and high-converting landing pages using WordPress, WooCommerce, React/Next.js, and Tailwind CSS.",
    skills: ["WordPress", "React / Next.js", "HTML / CSS / Tailwind", "Core Web Vitals"],
  },
];

const departments = ["All", "Marketing", "Paid Ads", "Design & Video", "Development"] as const;

const fieldClass =
  "w-full rounded-2xl border border-[#dce4f5] bg-white px-4 py-3.5 text-[15px] font-medium text-[#001e5e] outline-none transition placeholder:text-[#8a99b8] focus:border-[#eb0205] focus:ring-4 focus:ring-[#eb0205]/15";

export default function CareerJobs() {
  const [filter, setFilter] = useState<(typeof departments)[number]>("All");
  const [selectedRole, setSelectedRole] = useState<string>(jobs[0].title);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const visibleJobs = useMemo(
    () => (filter === "All" ? jobs : jobs.filter((j) => j.department === filter)),
    [filter]
  );

  function handleApply(roleTitle: string) {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <>
      {/* Open Positions */}
      <section id="openings" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                Open Roles
              </span>
              <h2 className="mt-4 font-display text-[clamp(30px,4vw,54px)] font-black leading-[1.1] tracking-tight text-[#001e5e]">
                Current Openings in Akurdi, Pune
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter jobs by department">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={filter === dept}
                  onClick={() => setFilter(dept)}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all ${
                    filter === dept
                      ? "bg-[#eb0205] text-white shadow-[0_8px_20px_rgba(235,2,5,0.28)]"
                      : "border border-[#dce4f5] bg-white/85 text-[#001e5e] hover:border-[#001e5e]"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {visibleJobs.map((job) => (
              <li
                key={job.id}
                className="flex flex-col rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_36px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#eb0205]/40 hover:shadow-[0_20px_50px_rgba(0,30,94,0.14)] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#fde8e8] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#eb0205]">
                    {job.department}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold text-[#64748b]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={14} className="text-[#eb0205]" /> {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} className="text-[#eb0205]" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase size={14} className="text-[#eb0205]" /> {job.experience}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-[26px] font-bold text-[#001e5e]">
                  {job.title}
                </h3>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                  {job.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#dce4f5] bg-[#f8faff] px-3.5 py-1.5 text-[13px] font-bold text-[#001e5e]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => handleApply(job.title)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#001e5e] px-6 py-3 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(0,30,94,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#eb0205]"
                  >
                    Apply Now <ArrowRight size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application Form */}
      <section ref={formRef} id="apply" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
        <div className="mx-auto max-w-4xl rounded-[36px] border border-[#dce4f5] bg-white p-7 shadow-[0_14px_45px_rgba(0,30,94,0.10)] sm:p-10">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
            Apply Online
          </span>
          <h2 className="mt-2 font-display text-[clamp(26px,3.2vw,42px)] font-black leading-tight text-[#001e5e]">
            Send Your Application
          </h2>
          <p className="mt-2 text-[16px] font-medium text-[#4a5878]">
            Don&rsquo;t see an exact match? Select &ldquo;General Application&rdquo; and tell us
            what you&rsquo;re great at.
          </p>

          {submitted ? (
            <div className="mt-8 grid place-items-center rounded-[28px] border border-[#dce4f5] bg-[#f8faff] p-10 text-center">
              <CheckCircle2 size={54} className="text-[#eb0205]" />
              <h3 className="mt-5 font-display text-[28px] font-bold text-[#001e5e]">
                Application received!
              </h3>
              <p className="mt-2 max-w-md text-[16px] font-medium text-[#4a5878]">
                Thank you for applying to Versatile Advertising. Our hiring team in Akurdi will
                review your profile and reach out soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full bg-[#001e5e] px-7 py-3 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#072a7a]"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="career-name" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Full name
                  </label>
                  <input
                    id="career-name"
                    name="name"
                    required
                    minLength={2}
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="career-email" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Email address
                  </label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="career-phone" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="career-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 94044 29155"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="career-role" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Role applying for
                  </label>
                  <select
                    id="career-role"
                    name="role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className={fieldClass}
                  >
                    {jobs.map((j) => (
                      <option key={j.id} value={j.title}>
                        {j.title}
                      </option>
                    ))}
                    <option value="General Application">General Application</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="career-exp" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Total experience
                  </label>
                  <input
                    id="career-exp"
                    name="experience"
                    placeholder="e.g. 2 years / Fresher"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="career-portfolio" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                    Portfolio / LinkedIn / Resume link
                  </label>
                  <input
                    id="career-portfolio"
                    name="portfolio"
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="career-note" className="mb-1.5 block text-[13px] font-extrabold text-[#001e5e]">
                  Tell us about your work
                </label>
                <textarea
                  id="career-note"
                  name="note"
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Share campaigns you've worked on, tools you use, and why you want to join..."
                  className={`${fieldClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
              >
                Submit Application <Send size={17} />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
