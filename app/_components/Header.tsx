"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, MessageSquareText, X } from "lucide-react";
import { useEnquiryModal } from "./EnquiryProvider";

type NavItem = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

const links: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
  // { label: "Why", href: "/why" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  // {
  //   label: "Domain",
  //   children: [
  //     { label: "Domain One", href: "/domain/one" },
  //     { label: "Domain Two", href: "/domain/two" },
  //   ],
  // },

];

function Logo() {
  return (
    <img src="/versatile-adv-logo.png" alt="Versatile Advertisment" />
  );
}

const navLink =
  "flex w-full items-center justify-between gap-2 rounded-full px-4 py-2.5 text-[17px] font-bold transition-colors hover:text-[#eb0205] xl:w-auto xl:justify-start";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();

  const closeAll = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkTone = (active: boolean) =>
    active ? "bg-[#fde8e8] text-[#eb0205]" : "text-[#001e5e]";

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 sm:px-6 lg:px-[72px]">
      <div className="relative mx-auto flex max-w-[1800px] items-center justify-between gap-6 rounded-[28px] border border-[#dce4f5] bg-white/85 px-4 py-3 shadow-[0_12px_40px_rgba(0,30,94,0.10)] backdrop-blur-xl sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeAll}
          aria-label="Versatile Advertisment"
          className="flex shrink-0 items-center gap-4"
        >
          <span className="grid  w-[200px] place-items-center">
            <Logo />
          </span>

        </Link>

        {/* Nav */}
        <nav
          aria-label="Main navigation"
          className={`${open ? "flex" : "hidden"
            } absolute left-0 right-0 top-full mt-3 max-h-[75vh] flex-col overflow-y-auto rounded-3xl border border-[#dce4f5] bg-white p-4 shadow-[0_20px_50px_rgba(0,30,94,0.16)] xl:static xl:mt-0 xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center xl:justify-end xl:gap-1 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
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
                      className={`text-[#64748b] transition-transform duration-200 xl:group-hover:rotate-90 xl:group-focus-within:rotate-90 ${activeDropdown === item.label ? "rotate-90" : ""
                        }`}
                    />
                  </button>

                  <div
                    className={`${activeDropdown === item.label ? "block" : "hidden"
                      } ml-4 mt-1 rounded-2xl bg-[#f5f8ff] p-2 xl:invisible xl:absolute xl:left-0 xl:top-full xl:ml-0 xl:mt-3 xl:block xl:min-w-[200px] xl:-translate-y-2 xl:border xl:border-[#dce4f5] xl:bg-white xl:opacity-0 xl:shadow-[0_16px_40px_rgba(0,30,94,0.14)] xl:transition-all xl:duration-200 xl:group-hover:visible xl:group-hover:translate-y-0 xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:translate-y-0 xl:group-focus-within:opacity-100`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={closeAll}
                        className={`block rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors hover:bg-[#fde8e8] hover:text-[#eb0205] ${isActive(child.href)
                          ? "bg-[#fde8e8] text-[#eb0205]"
                          : "text-[#001e5e]"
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
          <button
            type="button"
            onClick={() => {
              closeAll();
              openEnquiry();
            }}
            className="inline-flex items-center gap-2.5 rounded-[18px] bg-[#eb0205] px-5 py-3.5 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            Enquiry Now
            <MessageSquareText size={19} strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen((v) => !v);
              setActiveDropdown(null);
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f5f8ff] text-[#001e5e] shadow-sm ring-1 ring-[#dce4f5] transition-colors hover:bg-[#fde8e8] hover:text-[#eb0205] xl:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}