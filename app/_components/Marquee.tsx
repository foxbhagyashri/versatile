const items = [
  "Akurdi • PCMC • Pune",
  "9+ Years Expertise",
  "200+ Clients Served",
  "Search Engine Optimisation",
  "Social Media Marketing",
  "Google Ads & PPC",
  "Bulk & RCS SMS",
  "Meta WhatsApp API",
  "Web & Creative Design",
];

export default function Marquee() {
  // The list is rendered twice so the loop is seamless (-50% translate).
  const loop = [...items, ...items];

  return (
    <div
      aria-label="Agency highlights"
      className="overflow-hidden border-y border-[#dce4f5] bg-white/70 py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((text, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-10 pr-10 font-display text-[22px] font-bold whitespace-nowrap text-[#001e5e] sm:text-[32px]"
          >
            {text}
            <span className="h-2.5 w-2.5 rounded-full bg-[#eb0205]" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
