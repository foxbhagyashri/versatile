import Link from "next/link";
import {
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";

const tones = {
  navyTint:
    "bg-[#eef2fb] text-[#001e5e] border border-[#dce4f5] shadow-[0_10px_24px_rgba(0,30,94,0.12)]",
  navy: "bg-[#001e5e] text-white shadow-[0_10px_24px_rgba(0,30,94,0.25)]",
  redTint:
    "bg-[#fde8e8] text-[#eb0205] border border-[#fbd0d0] shadow-[0_10px_24px_rgba(235,2,5,0.14)]",
  red: "bg-[#eb0205] text-white shadow-[0_10px_24px_rgba(235,2,5,0.28)]",
} as const;

const channels: {
  name: string;
  Icon: typeof Search;
  tone: keyof typeof tones;
  pos: { left: string; top: string };
}[] = [
    { name: "SEO", Icon: Search, tone: "navyTint", pos: { left: "38%", top: "2%" } },
    { name: "Google Ads", Icon: Megaphone, tone: "navy", pos: { left: "74%", top: "12%" } },
    { name: "Social Media", Icon: Share2, tone: "redTint", pos: { left: "-10%", top: "20%" } },
    { name: "Meta WhatsApp", Icon: MessageCircle, tone: "red", pos: { left: "78%", top: "44%" } },
    { name: "PPC ROI", Icon: MousePointerClick, tone: "navyTint", pos: { left: "-10%", top: "56%" } },
    { name: "Bulk & RCS SMS", Icon: MessageSquare, tone: "redTint", pos: { left: "72%", top: "78%" } },
  ];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1800px] items-center gap-12 overflow-x-clip px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-2 lg:px-[72px] lg:pt-12">
      {/* Copy */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4f5] bg-white/85 px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#001e5e] shadow-sm">
          <MapPin size={16} className="text-[#eb0205]" />
          Akurdi, PCMC • Pune • 9+ Years Expertise
        </span>

        <h1 className="mt-6 bg-gradient-to-r from-[#001e5e] via-[#0a2e7a] to-[#eb0205] bg-clip-text font-display text-[clamp(38px,5.2vw,63px)] font-black leading-[1.05] tracking-tight text-transparent">
          Versatile Advertising — Digital Marketing Company in Akurdi, Pune
        </h1>

        <p className="mt-6 max-w-2xl text-[18px] font-medium leading-relaxed text-[#4a5878] sm:text-[20px]">
          We&rsquo;re a full-stack digital marketing company in Pune, based in
          Akurdi–PCMC, helping your business get real leads, not just clicks.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            <Sparkles size={18} />
            Start Growing Today
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-[#dce4f5] bg-white/85 px-8 py-4 text-[17px] font-bold text-[#001e5e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001e5e] hover:bg-white"
          >
            Explore Services
          </Link>
        </div>
      </div>

      {/* Visual */}
      <div aria-label="Digital marketing channels in Pune" className="flex justify-center">
        <div className="relative aspect-square w-full max-w-[580px]">
          {/* Rings */}
          <span className="absolute inset-0 rounded-full border border-dashed border-[#c8d4ec]" />
          <span className="absolute inset-[10%] rounded-full border border-dashed border-[#c8d4ec]" />

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 grid aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full border border-[#dce4f5] bg-white/95 p-4 text-center shadow-[0_20px_50px_rgba(0,30,94,0.16)] backdrop-blur">
            <strong className="text-4xl font-extrabold text-[#eb0205] sm:text-5xl">
              9+ Yrs
            </strong>
            <span className="mt-2 text-[12px] font-extrabold uppercase leading-snug tracking-[0.14em] text-[#001e5e] sm:text-[13px]">
              200+ Clients Served in Pune &amp; India
            </span>
          </div>

          {/* Floating pills */}
          {channels.map(({ name, Icon, tone, pos }, i) => (
            <span
              key={name}
              style={{ ...pos, animationDelay: `${i * -0.8}s` }}
              className={`absolute inline-flex animate-float items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[15px] font-bold sm:px-5 sm:py-3 sm:text-[17px] ${tones[tone]}`}
            >
              <Icon size={18} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
