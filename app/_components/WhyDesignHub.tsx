import {
  Box,
  Gauge,
  Headphones,
  Palette,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Reason = {
  title: string;
  text: string;
  Icon: LucideIcon;
};

const reasons: Reason[] = [
  {
    title: "Pristine Code",
    Icon: Box,
    text: "Readable structure and production-friendly SCSS organization for teams.",
  },
  {
    title: "Visual Consistency",
    Icon: Palette,
    text: "Design tokens and variables keep every module perfectly aligned.",
  },
  {
    title: "Fast Customization",
    Icon: Zap,
    text: "Edit layout and style quickly without fighting hidden dependencies.",
  },
  {
    title: "Reliable Support",
    Icon: Headphones,
    text: "Full documentation and support channels to keep your project moving without delays.",
  },
  {
    title: "Ultra Performance",
    Icon: Gauge,
    text: "Optimized assets and light scripts ensure lightning-fast load times.",
  },
  {
    title: "Conversion Ready",
    Icon: TrendingUp,
    text: "Strategic CTAs and layouts built specifically to drive user action.",
  },
];

export default function WhyDesignHub() {
  return (
    <section id="why" className="px-4 py-24 sm:px-6 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
            Why DesignHub
          </span>

          <h2 className="mt-6 font-display text-[clamp(38px,5vw,76px)] font-black leading-[1.08] tracking-tight text-[#2b2523]">
            A Page Flow Designed To Feel Alive
          </h2>

          <p className="mt-5 text-[17px] font-medium text-[#6b5d58] sm:text-lg">
            Uncompromising standards in every pixel and line of code.
          </p>
        </div>

        {/* Cards */}
        <ul className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map(({ title, text, Icon }, i) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-[36px] border border-white bg-white p-8 shadow-[0_10px_40px_rgba(185,128,108,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(120,90,160,0.18)] sm:p-10"
            >
              {/* Big faded number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[150px] font-black leading-none text-[#f3ece8] transition-colors duration-300 group-hover:text-[#ece3f2]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="relative grid h-20 w-20 place-items-center rounded-[22px] bg-[#f4f5f7] text-[#2f2523] shadow-[0_6px_18px_rgba(0,0,0,0.05)] ring-1 ring-black/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#9a82b3] group-hover:text-white group-hover:shadow-[0_14px_30px_rgba(154,130,179,0.5)]">
                <Icon size={34} strokeWidth={1.5} />
              </span>

              <h3 className="relative mt-14 font-display text-[26px] font-bold leading-tight text-[#2f2523] sm:text-[30px]">
                {title}
              </h3>
              <p className="relative mt-4 max-w-[420px] text-[17px] font-medium leading-relaxed text-[#5a4f4b]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}