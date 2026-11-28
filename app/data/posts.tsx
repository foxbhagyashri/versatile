export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  read: string;
  excerpt: string;
  body: string[];
  image?: string;
  gradient: string; // Tailwind gradient classes, used when there is no image
  badge: string; // Tailwind classes for the category chip
};

export const posts: Post[] = [
  {
    slug: "premium-react-website-templates",
    title: "Premium React Website Templates for Growing Online Businesses",
    category: "React",
    date: "26 May 2026",
    read: "6 min read",
    excerpt:
      "Why React templates help you launch faster, scale cleanly and keep your codebase easy to maintain.",
    body: [
      "Replace this with your real article content.",
      "Each string in this array renders as one paragraph.",
    ],
    gradient: "from-[#0f1b3d] to-[#16306b]",
    badge: "bg-[#e8b8a5] text-white",
  },
  {
    slug: "real-estate-startup-templates",
    title: "Why Modern Businesses Need Real Estate & Startup Website Templates",
    category: "Business",
    date: "24 May 2026",
    read: "5 min read",
    excerpt: "How purpose-built templates shorten the time from idea to a live website.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#2b3a33] to-[#58705f]",
    badge: "bg-[#2f8f5b] text-white",
  },
  {
    slug: "creative-multipurpose-design",
    title: "Creative Multipurpose Website Design for Digital Brands",
    category: "Design",
    date: "20 May 2026",
    read: "7 min read",
    excerpt: "Design choices that keep a multipurpose website feeling focused and on-brand.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#e9e8f4] to-[#cfd0ea]",
    badge: "bg-[#1f1a19] text-white",
  },
  {
    slug: "nextjs-tailwind-performance",
    title: "Next.js and Tailwind CSS: Building Fast Websites Without the Bloat",
    category: "React",
    date: "15 May 2026",
    read: "8 min read",
    excerpt: "Practical ways to keep bundles small and pages fast with the App Router.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#1d2b64] to-[#3a5bbf]",
    badge: "bg-[#e8b8a5] text-white",
  },
  {
    slug: "seo-basics-for-templates",
    title: "SEO Basics Every Website Template Should Get Right",
    category: "SEO",
    date: "10 May 2026",
    read: "5 min read",
    excerpt: "Semantic HTML, metadata and Core Web Vitals: the foundation of getting found.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#f3d58f] to-[#e8b8a5]",
    badge: "bg-[#7a5249] text-white",
  },
  {
    slug: "choosing-the-right-demo",
    title: "How to Choose the Right Demo for Your Next Project",
    category: "Business",
    date: "04 May 2026",
    read: "4 min read",
    excerpt: "A simple checklist for matching a template to your audience and goals.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#9cc8b4] to-[#5f8f7a]",
    badge: "bg-[#2f8f5b] text-white",
  },
];