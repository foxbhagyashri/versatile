"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Download, Menu, X } from "lucide-react";

type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

const links: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Why", href: "/why" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  {
    label: "Domain",
    children: [
      { label: "Domain One", href: "/domain/one" },
      { label: "Domain Two", href: "/domain/two" },
    ],
  },
  {
    label: "Widgets",
    children: [
      { label: "Widget One", href: "/widgets/one" },
      { label: "Widget Two", href: "/widgets/two" },
    ],
  },
];

function Logo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <path
        d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z"
        fill="#e9b9a6"
      />
      <path d="M24 24 L28 28 L24 44 L20 28 Z" fill="#9cc8b4" />
    </svg>
  );
}

const navLink =
  "flex w-full items-center justify-between gap-2 rounded-full px-4 py-2.5 text-[17px] font-bold transition-colors hover:text-[#b9806c] xl:w-auto xl:justify-start";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const closeAll = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkTone = (active: boolean) =>
    active ? "bg-[#f7e6dd] text-[#b9806c]" : "text-[#4a3b38]";

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 sm:px-6 lg:px-[72px]">
      <div className="relative mx-auto flex max-w-[1800px] items-center justify-between gap-6 rounded-[28px] border border-white/80 bg-[#fffaf6]/80 px-4 py-3 shadow-[0_12px_40px_rgba(185,128,108,0.12)] backdrop-blur-xl sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeAll}
          aria-label="DesignHub home"
          className="flex shrink-0 items-center gap-4"
        >
          <span className="grid h-[58px] w-[58px] place-items-center rounded-[20px] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.07)] ring-1 ring-black/5">
            <Logo />
          </span>
          <span className="font-sans text-[28px] font-extrabold tracking-tight text-[#7a5249] sm:text-[32px]">
            DesignHub
          </span>
        </Link>

        {/* Nav */}
        <nav
          aria-label="Main navigation"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full mt-3 max-h-[75vh] flex-col overflow-y-auto rounded-3xl border border-white/80 bg-[#fffaf6] p-4 shadow-[0_20px_50px_rgba(185,128,108,0.18)] xl:static xl:mt-0 xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center xl:justify-end xl:gap-1 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
        >
          {links.map((item) => (
            <div key={item.label} className="group relative">
              {item.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={activeDropdown === item.label}
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === item.label ? null : item.label
                      )
                    }
                    className={`${navLink} ${linkTone(
                      item.children.some((c) => isActive(c.href))
                    )}`}
                  >
                    {item.label}
                    <ChevronRight
                      size={18}
                      strokeWidth={1.75}
                      className={`text-[#8a7a76] transition-transform duration-200 xl:group-hover:rotate-90 xl:group-focus-within:rotate-90 ${
                        activeDropdown === item.label ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`${
                      activeDropdown === item.label ? "block" : "hidden"
                    } ml-4 mt-1 rounded-2xl bg-white/70 p-2 xl:invisible xl:absolute xl:left-0 xl:top-full xl:ml-0 xl:mt-3 xl:block xl:min-w-[200px] xl:-translate-y-2 xl:border xl:border-white/80 xl:bg-[#fffaf6] xl:opacity-0 xl:shadow-[0_16px_40px_rgba(185,128,108,0.18)] xl:transition-all xl:duration-200 xl:group-hover:visible xl:group-hover:translate-y-0 xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:translate-y-0 xl:group-focus-within:opacity-100`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={closeAll}
                        className={`block rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors hover:bg-[#f7e6dd] hover:text-[#7a5249] ${
                          isActive(child.href)
                            ? "bg-[#f7e6dd] text-[#7a5249]"
                            : "text-[#5a4a46]"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href!}
                  onClick={closeAll}
                  aria-current={isActive(item.href!) ? "page" : undefined}
                  className={`${navLink} ${linkTone(isActive(item.href!))}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2.5 rounded-[18px] bg-[#e8b8a5] px-5 py-3.5 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(232,184,165,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dfa690]"
          >
            Download
            <Download size={22} strokeWidth={2} />
          </Link>

          <button
            type="button"
            onClick={() => {
              setOpen((v) => !v);
              setActiveDropdown(null);
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#4a3b38] shadow-sm ring-1 ring-black/5 transition-colors hover:bg-[#f7e6dd] xl:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}