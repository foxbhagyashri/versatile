import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

type Props = {
  badge?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export default function PageShell({ badge, title, subtitle, children }: Props) {
  return (
    <>
      <Header />
      <main>
        <section className="px-4 pb-6 pt-10 text-center sm:px-6 lg:px-[72px] lg:pt-14">
          <div className="mx-auto max-w-4xl">
            {badge && (
              <span className="inline-flex rounded-full border border-[#dce4f5] bg-white/80 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#001e5e]">
                {badge}
              </span>
            )}
            <h1 className="mt-6 font-display text-[clamp(40px,5.6vw,56px)] font-black leading-[1.05] tracking-tight text-[#001e5e]">
              {title}
            </h1>
            {subtitle && (
              <p className="mx-auto mt-6 max-w-2xl text-[18px] font-medium leading-relaxed text-[#4a5878]">
                {subtitle}
              </p>
            )}
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}