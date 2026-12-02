import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "../_components/PageShell";
import BlogList from "./BlogList";
import { posts } from "../data/posts";

export const metadata: Metadata = {
  title: "Blog – DesignHub",
  description:
    "Insights on React templates, website design, SEO and digital growth from the DesignHub team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <PageShell
      badge="Latest Blogs"
      title="Insights & Digital Growth Articles"
      subtitle="Explore modern website templates, startup ideas, React UI designs, and business-focused digital solutions."
    >
      <BlogList posts={posts} />

      {/* CTA */}
      <section className="px-4 pb-14 pt-4 sm:px-6 lg:px-[72px]">
        <div className="mx-auto max-w-[1300px] rounded-[40px] bg-gradient-to-br from-[#001e5e] via-[#062a75] to-[#001544] px-6 py-16 text-center shadow-[0_30px_80px_rgba(0,30,94,0.32)] sm:px-12 sm:py-20">
          <h2 className="text-[clamp(30px,4vw,56px)] font-extrabold leading-tight tracking-tight text-white">
            Want to see it in action?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium text-[#c8d5ef]">
            Browse our launch-ready demos and find the right starting point.
          </p>
          <Link
            href="/#demos"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
          >
            Explore demos <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}