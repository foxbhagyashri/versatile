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
    gradient: "from-[#001e5e] to-[#0b338a]",
    badge: "bg-[#eb0205] text-white",
  },
  {
    slug: "real-estate-startup-templates",
    title: "Why Modern Businesses Need Real Estate & Startup Website Templates",
    category: "Business",
    date: "24 May 2026",
    read: "5 min read",
    excerpt: "How purpose-built templates shorten the time from idea to a live website.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#001e5e] to-[#eb0205]",
    badge: "bg-[#001e5e] text-white",
  },
  {
    slug: "creative-multipurpose-design",
    title: "Creative Multipurpose Website Design for Digital Brands",
    category: "Design",
    date: "20 May 2026",
    read: "7 min read",
    excerpt: "Design choices that keep a multipurpose website feeling focused and on-brand.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#001544] to-[#1e3a8a]",
    badge: "bg-[#eb0205] text-white",
  },
  {
    slug: "nextjs-tailwind-performance",
    title: "Next.js and Tailwind CSS: Building Fast Websites Without the Bloat",
    category: "React",
    date: "15 May 2026",
    read: "8 min read",
    excerpt: "Practical ways to keep bundles small and pages fast with the App Router.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#0b338a] to-[#001e5e]",
    badge: "bg-[#eb0205] text-white",
  },
  {
    slug: "seo-basics-for-templates",
    title: "SEO Basics Every Website Template Should Get Right",
    category: "SEO",
    date: "10 May 2026",
    read: "5 min read",
    excerpt: "Semantic HTML, metadata and Core Web Vitals: the foundation of getting found.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#eb0205] to-[#001e5e]",
    badge: "bg-[#001e5e] text-white",
  },
  {
    slug: "choosing-the-right-demo",
    title: "How to Choose the Right Demo for Your Next Project",
    category: "Business",
    date: "04 May 2026",
    read: "4 min read",
    excerpt: "A simple checklist for matching a template to your audience and goals.",
    body: ["Replace this with your real article content."],
    gradient: "from-[#1e3a8a] to-[#001544]",
    badge: "bg-[#eb0205] text-white",
  },
];