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
        <section className="px-4 pb-10 pt-16 text-center sm:px-6 lg:px-[72px] lg:pt-24">
          <div className="mx-auto max-w-4xl">
            {badge && (
              <span className="inline-flex rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                {badge}
              </span>
            )}
            <h1 className="mt-6 font-display text-[clamp(40px,5.6vw,88px)] font-black leading-[1.05] tracking-tight text-[#2b2523]">
              {title}
            </h1>
            {subtitle && (
              <p className="mx-auto mt-6 max-w-2xl text-[18px] font-medium leading-relaxed text-[#5a4f4b]">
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