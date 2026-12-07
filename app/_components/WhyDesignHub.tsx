import {
  Award,
  BarChart3,
  Building2,
  Eye,
  Layers,
  MapPin,
  type LucideIcon,
} from "lucide-react";

type Reason = {
  title: string;
  text: string;
  Icon: LucideIcon;
};

const reasons: Reason[] = [
  {
    title: "9+ years of experience",
    Icon: Award,
    text: "Supporting businesses in Pune, PCMC, and India-wide for more than 9+ years.",
  },
  {
    title: "Client base",
    Icon: Building2,
    text: "200+ clients served across sectors — retail, manufacturing, education, services.",
  },
  {
    title: "Local presence, local insight",
    Icon: MapPin,
    text: "We operate from Akurdi, so we understand the PCMC/Pune business ecosystem.",
  },
  {
    title: "Full-service agency",
    Icon: Layers,
    text: "Marketing, development, and design all under one roof. No juggling multiple vendors.",
  },
  {
    title: "Measurable results",
    Icon: BarChart3,
    text: "We won’t just show you traffic; we’ll show you leads, conversions, and ROI.",
  },
  {
    title: "Transparent process",
    Icon: Eye,
    text: "Monthly reports, dashboards, and face-to-face (if needed) in Akurdi.",
  },
];

export default function WhyDesignHub() {
  return (
    <section id="why" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
            Why Versatile Advertising
          </span>

          <h2 className="mt-5 font-display text-[clamp(32px,4.4vw,62px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
            Why We&rsquo;re Known as the Best Digital Marketing Company in PCMC &amp; Pune
          </h2>
        </div>

        {/* Cards */}
        <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map(({ title, text, Icon }, i) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-[32px] border border-[#dce4f5] bg-white p-7 shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_24px_60px_rgba(0,30,94,0.16)] sm:p-9"
            >
              {/* Big faded number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[130px] font-black leading-none text-[#eef2fb] transition-colors duration-300 group-hover:text-[#fde8e8]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="relative grid h-16 w-16 place-items-center rounded-[20px] bg-[#eef2fb] text-[#001e5e] shadow-[0_6px_18px_rgba(0,30,94,0.06)] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#eb0205] group-hover:text-white group-hover:shadow-[0_14px_30px_rgba(235,2,5,0.35)]">
                <Icon size={30} strokeWidth={1.5} />
              </span>

              <h3 className="relative mt-8 font-display text-[24px] font-bold leading-tight text-[#001e5e] sm:text-[26px]">
                {title}
              </h3>
              <p className="relative mt-3 max-w-[420px] text-[16px] font-medium leading-relaxed text-[#4a5878]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
