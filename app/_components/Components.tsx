"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  Ban,
  Building2,
  Calendar,
  CalendarCheck,
  CalendarRange,
  CircleHelp,
  ClipboardList,
  Filter,
  Gem,
  Hash,
  Images,
  KeyRound,
  LayoutGrid,
  LogIn,
  Map,
  MessageCircleHeart,
  PanelRight,
  PanelTop,
  Table,
  Type,
  UserPlus,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; Icon: LucideIcon; href: string };

const items: Item[] = [
  { label: "Cards", Icon: LayoutGrid, href: "#" },
  { label: "Header", Icon: PanelTop, href: "#" },
  { label: "Footer", Icon: PanelRight, href: "#" },
  { label: "Filter", Icon: Filter, href: "#" },
  { label: "Flatpickr", Icon: CalendarCheck, href: "#" },
  { label: "Input Mask", Icon: Hash, href: "#" },

  { label: "About", Icon: Building2, href: "#" },
  { label: "Team", Icon: Users, href: "#" },
  { label: "Testimonial", Icon: MessageCircleHeart, href: "#" },
  { label: "Form", Icon: ClipboardList, href: "#" },
  { label: "Table", Icon: Table, href: "#" },
  { label: "Calender", Icon: Calendar, href: "#" },

  { label: "Date Range", Icon: CalendarRange, href: "#" },
  { label: "Pricing", Icon: Gem, href: "#" },
  { label: "Maps", Icon: Map, href: "#" },
  { label: "Icons", Icon: Type, href: "#" },
  { label: "Gallery", Icon: Images, href: "#" },
  { label: "Cta", Icon: Zap, href: "#" },

  { label: "Login", Icon: LogIn, href: "#" },
  { label: "Password", Icon: KeyRound, href: "#" },
  { label: "Signup", Icon: UserPlus, href: "#" },
  { label: "FAQ", Icon: CircleHelp, href: "#" },
  { label: "404", Icon: Ban, href: "#" },
  { label: "Maintenance", Icon: Wrench, href: "#" },
];

// Ring diameters in px for the cursor ripple
const rings = [100, 200, 300, 400, 500];

export default function Components() {
  const panelRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  // Move the ripple with the cursor without re-rendering React
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const panel = panelRef.current;
    const ripple = rippleRef.current;
    if (!panel || !ripple) return;
    const rect = panel.getBoundingClientRect();
    ripple.style.transform = `translate(${e.clientX - rect.left}px, ${
      e.clientY - rect.top
    }px)`;
    ripple.style.opacity = "1";
  };

  const handleLeave = () => {
    if (rippleRef.current) rippleRef.current.style.opacity = "0";
  };

  return (
    <section id="components" className="px-4 pb-12 pt-6 sm:px-6 lg:px-[72px]">
      <div
        ref={panelRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative mx-auto max-w-[1300px] overflow-hidden rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-5 py-16 shadow-[0_30px_80px_rgba(0,30,94,0.35)] sm:px-10 sm:py-20"
      >
        {/* Cursor ripple (sits behind the tiles) */}
        <div
          ref={rippleRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-300"
        >
          {rings.map((size, i) => (
            <span
              key={size}
              className="absolute rounded-full border border-[#eb0205]/25 bg-[#eb0205]/[0.06]"
              style={{
                width: size,
                height: size,
                left: -size / 2,
                top: -size / 2,
                transition: `transform 400ms ease ${i * 40}ms`,
              }}
            />
          ))}
        </div>

        <div className="relative">
          <h2 className="text-center font-sans text-[clamp(32px,4.4vw,64px)] font-extrabold leading-tight tracking-tight text-white">
            Explore Creative Components
          </h2>

          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
            {items.map(({ label, Icon, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex aspect-[1.15/1] flex-col items-center justify-center gap-4 rounded-[28px] border border-white/20 bg-white/[0.08] text-white/90 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205] hover:bg-[#eb0205] hover:text-white hover:shadow-[0_18px_40px_rgba(235,2,5,0.35)]"
                >
                  <Icon
                    size={38}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-[14px] font-bold">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}