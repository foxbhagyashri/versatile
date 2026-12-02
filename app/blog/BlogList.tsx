"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { Post } from "../data/posts";

function Cover({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${post.gradient} ${className}`}>
      {post.image && (
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <span
        className={`absolute left-4 top-4 rounded-lg px-3 py-1.5 text-[12px] font-bold ${post.badge}`}
      >
        {post.category}
      </span>
    </div>
  );
}

export default function BlogList({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
    );
  }, [posts, category, query]);

  // Show a featured card only on the unfiltered view
  const showFeatured = category === "All" && !query.trim() && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const rest = showFeatured ? filtered.slice(1) : filtered;

  return (
    <section className="px-4 pb-12 pt-4 sm:px-6 lg:px-[72px]">
      <div className="mx-auto max-w-[1800px]">
        {/* Toolbar */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2.5 text-[14px] font-bold transition-all duration-200 ${
                  category === c
                    ? "bg-[#eb0205] text-white shadow-[0_8px_20px_rgba(235,2,5,0.28)]"
                    : "border border-[#dce4f5] bg-white/80 text-[#001e5e] hover:border-[#001e5e] hover:bg-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="relative block w-full lg:w-[340px]">
            <span className="sr-only">Search articles</span>
            <Search
              size={18}
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#64748b]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-[#dce4f5] bg-white py-3.5 pl-12 pr-5 text-[15px] font-medium text-[#001e5e] outline-none transition placeholder:text-[#8a99b8] focus:border-[#eb0205] focus:ring-4 focus:ring-[#eb0205]/15"
            />
          </label>
        </div>

        {/* Featured */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-10 grid overflow-hidden rounded-[36px] border border-[#dce4f5] bg-white shadow-[0_10px_40px_rgba(0,30,94,0.10)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#eb0205]/40 hover:shadow-[0_28px_70px_rgba(0,30,94,0.18)] lg:grid-cols-2"
          >
            <Cover post={featured} className="aspect-[16/10] lg:aspect-auto lg:min-h-[420px]" />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                Featured article
              </span>
              <div className="mt-4 flex items-center gap-3 text-[14px] font-medium text-[#64748b]">
                <time>{featured.date}</time>
                <span aria-hidden="true">•</span>
                <span>{featured.read}</span>
              </div>
              <h2 className="mt-4 font-display text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15] text-[#001e5e]">
                {featured.title}
              </h2>
              <p className="mt-4 text-[17px] font-medium leading-relaxed text-[#4a5878]">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-flex items-center gap-1.5 text-[16px] font-bold text-[#eb0205] group-hover:text-[#001e5e]">
                Read article
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        )}

        {/* Grid */}
        {rest.length > 0 ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#dce4f5] bg-white shadow-[0_10px_40px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-[#eb0205]/40 hover:shadow-[0_28px_70px_rgba(0,30,94,0.18)]"
                >
                  <Cover post={post} className="aspect-[3/2]" />
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-[14px] font-medium text-[#64748b]">
                      <time>{post.date}</time>
                      <span aria-hidden="true">•</span>
                      <span>{post.read}</span>
                    </div>
                    <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-[#001e5e] sm:text-[24px]">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#4a5878]">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-bold text-[#eb0205] group-hover:text-[#001e5e]">
                      Read article
                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          !featured && (
            <div className="mt-12 rounded-[28px] border border-[#dce4f5] bg-white p-12 text-center shadow-[0_10px_40px_rgba(0,30,94,0.08)]">
              <p className="font-display text-[28px] font-bold text-[#001e5e]">No articles found</p>
              <p className="mt-2 text-[16px] font-medium text-[#4a5878]">
                Try a different search or category.
              </p>
            </div>
          )
        )}
      </div>
    </section>
  );
}