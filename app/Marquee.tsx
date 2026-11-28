const items = [
  "Interactive Demos",
  "Mobile First",
  "SEO Optimized",
  "W3C Valid",
  "Bootstrap 5",
  "SCSS Variables",
  "Gulp Workflow",
  "GSAP Actions",
  "Lenis Scroll",
];

export default function Marquee() {
  // The list is rendered twice so the loop is seamless (-50% translate).
  const loop = [...items, ...items];

  return (
    <div
      aria-label="Template features"
      className="overflow-hidden border-y border-[#ecdcd3] bg-white/50 py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((text, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-10 pr-10 font-display text-[28px] font-bold whitespace-nowrap text-[#5c4b46] sm:text-[34px]"
          >
            {text}
            <span className="h-2 w-2 rounded-full bg-[#e8b8a5]" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}