import {
  Activity,
  Building2,
  Car,
  CupSoda,
  Heart,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const tones = {
  lavender: "bg-[#eef2fb] text-[#001e5e] border border-[#dce4f5] shadow-[0_10px_24px_rgba(0,30,94,0.12)]",
  lime: "bg-[#001e5e] text-white shadow-[0_10px_24px_rgba(0,30,94,0.25)]",
  peach: "bg-[#fde8e8] text-[#eb0205] border border-[#fbd0d0] shadow-[0_10px_24px_rgba(235,2,5,0.14)]",
  pink: "bg-[#eb0205] text-white shadow-[0_10px_24px_rgba(235,2,5,0.28)]",
} as const;

const demos: {
  name: string;
  Icon: typeof Heart;
  tone: keyof typeof tones;
  pos: { left: string; top: string };
}[] = [
  { name: "Onlinestore", Icon: ShoppingBag, tone: "lavender", pos: { left: "36%", top: "1%" } },
  { name: "Real-Estate", Icon: Building2, tone: "lime", pos: { left: "76%", top: "10%" } },
  { name: "blushbloom-beauty", Icon: Heart, tone: "peach", pos: { left: "-15%", top: "18%" } },
  { name: "Zenvino", Icon: CupSoda, tone: "pink", pos: { left: "91%", top: "40%" } },
  { name: "Drivaro", Icon: Car, tone: "lavender", pos: { left: "-13%", top: "54%" } },
  { name: "Fitbegin", Icon: Activity, tone: "pink", pos: { left: "81%", top: "78%" } },
];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1800px] items-center gap-12 overflow-x-clip px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-2 lg:px-[72px] lg:pt-12">
      {/* Copy */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4f5] bg-white/80 px-5 py-3 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e] shadow-sm">
          <Sparkles size={16} className="text-[#eb0205]" />
          Motion-driven template system
        </span>

        <h1 className="mt-8 bg-gradient-to-r from-[#001e5e] via-[#0a2e7a] to-[#eb0205] bg-clip-text font-display text-[clamp(44px,6.2vw,104px)] font-black leading-[1.02] tracking-tight text-transparent">
          Premium React Website Templates &amp; HTML Agency Templates
        </h1>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#demos"
            className="inline-flex items-center rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            Explore demos
          </a>
          <a
            href="/pricing"
            className="inline-flex items-center rounded-full border border-[#dce4f5] bg-white/80 px-8 py-4 text-[17px] font-bold text-[#001e5e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001e5e] hover:bg-white"
          >
            View pricing
          </a>
        </div>
      </div>

      {/* Visual */}
      <div aria-label="Available demos" className="flex justify-center">
        <div className="relative aspect-square w-full max-w-[620px]">
          {/* Rings */}
          <span className="absolute inset-0 rounded-full border border-dashed border-[#c8d4ec]" />
          <span className="absolute inset-[10%] rounded-full border border-dashed border-[#c8d4ec]" />

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 grid aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full border border-[#dce4f5] bg-white/90 text-center shadow-[0_20px_50px_rgba(0,30,94,0.16)] backdrop-blur">
            <strong className="text-5xl font-extrabold text-[#eb0205]">6+</strong>
            <span className="mt-2 px-4 text-[13px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#001e5e]">
              Launch-ready demos
            </span>
          </div>

          {/* Floating pills */}
          {demos.map(({ name, Icon, tone, pos }, i) => (
            <span
              key={name}
              style={{ ...pos, animationDelay: `${i * -0.8}s` }}
              className={`absolute inline-flex animate-float items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3 text-[18px] font-bold ${tones[tone]}`}
            >
              <Icon size={20} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}