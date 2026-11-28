import {
  Atom,
  Braces,
  CupSoda,
  LayoutGrid,
  Package,
  Paintbrush,
} from "lucide-react";

const stack = [
  {
    title: "Bootstrap 5",
    Icon: Braces,
    text: "It is designed to generate responsive front-end web development that is mobile-friendly.",
  },
  {
    title: "React",
    Icon: Atom,
    tilt: true,
    text: "Build dynamic, scalable and high-performance web applications using reusable React components.",
  },
  {
    title: "NPM",
    Icon: Package,
    text: "Node.js source code or a pre-built installer for your platform, and start developing today.",
  },
  {
    title: "SCSS",
    Icon: Paintbrush,
    text: "SCSS variables and mixins keep styles organized, reusable and easy to customize.",
  },
  {
    title: "Gulp",
    Icon: CupSoda,
    text: "Gulp automates repetitive tasks such as compiling SCSS, minifying code and refreshing the browser.",
  },
  {
    title: "Layout",
    Icon: LayoutGrid,
    text: "The responsive grid layout adapts cleanly to every screen size, from phones to wide desktops.",
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="px-4 py-24 sm:px-6 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-[clamp(34px,4.6vw,68px)] font-black leading-[1.08] tracking-tight text-[#5c4b46]">
            React &amp; HTML Technology Stack
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-[#7d6c67] sm:text-xl">
            Built using modern React Templates and responsive HTML Agency
            Templates for startups and businesses.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(({ title, Icon, text, tilt }) => (
            <article
              key={title}
              className="group rounded-[28px] border border-white/80 bg-[#fffaf6]/80 p-8 shadow-[0_12px_40px_rgba(185,128,108,0.10)] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(185,128,108,0.20)]"
            >
              <span
                className={`grid h-[84px] w-[84px] place-items-center rounded-[24px] bg-white text-[#c98f79] shadow-[0_6px_18px_rgba(0,0,0,0.07)] ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105 ${
                  tilt ? "-rotate-12 group-hover:-rotate-6" : ""
                }`}
              >
                <Icon size={44} strokeWidth={1.4} />
              </span>

              <h3 className="mt-6 font-sans text-2xl font-extrabold text-[#4a3b38]">
                {title}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#7d6c67]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}