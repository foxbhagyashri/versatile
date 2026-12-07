import {
  Compass,
  Gauge,
  LineChart,
  Rocket,
  SearchCheck,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    title: "Investigate",
    Icon: SearchCheck,
    text: "We analyse your audience in Pune/PCMC, your competitors, and your current gaps.",
  },
  {
    title: "Strategise",
    Icon: Compass,
    text: "We build a customised roadmap combining marketing + development + design.",
  },
  {
    title: "Execute",
    Icon: Rocket,
    text: "Campaigns that reach your local target (through SMO, social ads, Google Ads), websites that convert, visuals that build trust.",
  },
  {
    title: "Optimise",
    Icon: Gauge,
    text: "We measure every rupee, refine until it works, and produce monthly insights.",
  },
  {
    title: "Scale",
    Icon: TrendingUp,
    text: "Once the engine runs, we scale your leads, your brand, your ROI.",
  },
];

export default function GrowthModel() {
  return (
    <section id="growth-model" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4f5] bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
            <LineChart size={14} className="text-[#eb0205]" />
            5-Step Growth Pathway
          </span>
          <h2 className="mt-5 font-display text-[clamp(32px,4.2vw,46px)] font-black leading-[1.08] tracking-tight text-[#001e5e]">
            How Our Proven 5-Step Growth Model Transforms Brands Across Akurdi and Pune?
          </h2>
          <p className="mt-4 text-[17px] font-medium text-[#4a5878] sm:text-lg">
            We don&rsquo;t just sell services — we design a growth pathway. Here&rsquo;s our
            proven model:
          </p>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {steps.map(({ title, text, Icon }, i) => (
            <li
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#dce4f5] bg-white p-6 shadow-[0_10px_32px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_22px_50px_rgba(0,30,94,0.16)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-1 select-none font-display text-[88px] font-black leading-none text-[#eef2fb] transition-colors group-hover:text-[#fde8e8]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                  <Icon size={26} strokeWidth={1.6} />
                </span>
                <span className="rounded-full bg-[#fde8e8] px-3 py-1 text-[12px] font-extrabold text-[#eb0205]">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-6 font-display text-[24px] font-bold text-[#001e5e]">
                {title}
              </h3>
              <p className="relative mt-2.5 text-[15px] font-medium leading-relaxed text-[#4a5878]">
                {text}
              </p>
            </li>
          ))}
        </ol>

        {/* Why it matters callout */}
        <div className="mt-8 rounded-[28px] border border-[#001e5e]/15 bg-[#001e5e] p-6 text-white shadow-[0_20px_50px_rgba(0,30,94,0.22)] sm:p-8">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
            Why it matters
          </p>
          <p className="mt-2 max-w-5xl text-[17px] font-semibold leading-relaxed text-[#e2eaf8] sm:text-[19px]">
            You&rsquo;re not hiring a &ldquo;digital marketing agency in Pune&rdquo; that does
            tools and tactics. You&rsquo;re partnering with a growth engine based in Akurdi, for the
            PCMC-Pune market specifically.
          </p>
        </div>
      </div>
    </section>
  );
}
