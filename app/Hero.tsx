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
  lavender: "bg-[#dcd9fb] text-[#3b3670] shadow-[0_10px_24px_rgba(124,116,220,0.22)]",
  lime: "bg-[#eef4c4] text-[#4b5424] shadow-[0_10px_24px_rgba(170,186,70,0.22)]",
  peach: "bg-[#fbd9c6] text-[#6b3f2e] shadow-[0_10px_24px_rgba(232,150,110,0.25)]",
  pink: "bg-[#fcd6da] text-[#7a3a44] shadow-[0_10px_24px_rgba(232,120,135,0.22)]",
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
    <section className="mx-auto grid max-w-[1800px] items-center gap-16 overflow-x-clip px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-2 lg:px-[72px] lg:pt-20">
      {/* Copy */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ecdcd3] bg-white/60 px-5 py-3 text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#5a4a46]">
          <Sparkles size={16} className="text-[#e8b8a5]" />
          Motion-driven template system
        </span>

        <h1 className="mt-8 bg-gradient-to-r from-[#5c4b46] to-[#4a5a52] bg-clip-text font-display text-[clamp(44px,6.2vw,104px)] font-black leading-[1.02] tracking-tight text-transparent">
          Premium React Website Templates &amp; HTML Agency Templates
        </h1>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#demos"
            className="inline-flex items-center rounded-full bg-[#e8b8a5] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(232,184,165,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfa690]"
          >
            Explore demos
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center rounded-full border border-[#e3cfc4] bg-white/60 px-8 py-4 text-[17px] font-bold text-[#4a3b38] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            View pricing
          </a>
        </div>
      </div>

      {/* Visual */}
      <div aria-label="Available demos" className="flex justify-center">
        <div className="relative aspect-square w-full max-w-[620px]">
          {/* Rings */}
          <span className="absolute inset-0 rounded-full border border-dashed border-[#e3d3ca]" />
          <span className="absolute inset-[10%] rounded-full border border-dashed border-[#e3d3ca]" />

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 grid aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full bg-white/80 text-center shadow-[0_20px_50px_rgba(185,128,108,0.18)] backdrop-blur">
            <strong className="text-5xl font-extrabold text-[#2f2523]">6+</strong>
            <span className="mt-2 px-4 text-[13px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#3f322f]">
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