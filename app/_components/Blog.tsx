import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Post = {
    title: string;
    category: string;
    date: string;
    read: string;
    href: string;
    image?: string; // e.g. "/blog/react.jpg"
    badge: string; // Tailwind classes for the category chip
    gradient: string; // fallback when there is no image
};

const posts: Post[] = [
    {
        title: "Premium React Website Templates for Growing Online Businesses",
        category: "React",
        date: "26 May 2026",
        read: "6 min read",
        href: "#",
        badge: "bg-[#e8b8a5] text-white",
        gradient: "from-[#0f1b3d] to-[#16306b]",
    },
    {
        title: "Why Modern Businesses Need Real Estate & Startup Website Templates",
        category: "Business",
        date: "24 May 2026",
        read: "5 min read",
        href: "#",
        badge: "bg-[#2f8f5b] text-white",
        gradient: "from-[#2b3a33] to-[#58705f]",
    },
    {
        title: "Creative Multipurpose Website Design for Digital Brands",
        category: "Design",
        date: "20 May 2026",
        read: "7 min read",
        href: "#",
        badge: "bg-[#1f1a19] text-white",
        gradient: "from-[#e9e8f4] to-[#cfd0ea]",
    },
];

export default function Blog() {
    return (
        <section id="blog" className="bg-[#fdf3ec] px-4 py-24 sm:px-6 lg:px-[72px]">
            <div className="mx-auto max-w-[1800px]">
                {/* Heading */}
                <div className="mx-auto max-w-5xl text-center">
                    <span className="inline-flex items-center rounded-full border border-[#e8d8cf] bg-white/60 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#4a3b38]">
                        Latest Blogs
                    </span>

                    <h2 className="mt-6 font-display text-[clamp(38px,5vw,76px)] font-black leading-[1.08] tracking-tight text-[#2b2523]">
                        Insights &amp; Digital Growth Articles
                    </h2>

                    <p className="mx-auto mt-5 max-w-3xl text-[16px] font-medium text-[#6b5d58] sm:text-[17px]">
                        Explore modern website templates, startup ideas, React UI designs,
                        and business-focused digital solutions for online success.
                    </p>
                </div>

                {/* Cards */}
                <ul className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {posts.map((post) => (
                        <li key={post.title}>
                            <Link
                                href={post.href}
                                className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_10px_40px_rgba(185,128,108,0.10)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(185,128,108,0.22)]"
                            >
                                {/* Image */}
                                <div
                                    className={`relative aspect-[3/2] overflow-hidden bg-gradient-to-br ${post.gradient}`}
                                >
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

                                {/* Body */}
                                <div className="flex flex-1 flex-col p-6 sm:p-8">
                                    <div className="flex items-center gap-3 text-[14px] font-medium text-[#8a7a76]">
                                        <time>{post.date}</time>
                                        <span aria-hidden="true">•</span>
                                        <span>{post.read}</span>
                                    </div>

                                    <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-[#2f2523] sm:text-[24px]">
                                        {post.title}
                                    </h3>

                                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-bold text-[#c98f79] transition-colors group-hover:text-[#7a5249]">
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
            </div>
        </section>
    );
}