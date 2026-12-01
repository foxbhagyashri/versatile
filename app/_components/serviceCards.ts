import {
  CodeXml,
  Headphones,
  Palette,
  Rocket,
  Search,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceCardItem = {
  slug: string;
  href: string;
  title: string;
  Icon: LucideIcon;
  text: string;
  points: string[];
  timeline: string;
  price: string;
};

export const serviceCards: ServiceCardItem[] = [
  {
    slug: "website-design",
    href: "/services/website-design",
    title: "Website Design",
    Icon: Palette,
    text: "Modern, conversion-focused layouts that match your brand from the first scroll.",
    points: ["Custom UI design", "Design system and tokens", "Motion and interactions"],
    timeline: "2 – 4 weeks",
    price: "From $1,200",
  },
  {
    slug: "react-development",
    href: "/services/react-development",
    title: "React Development",
    Icon: CodeXml,
    text: "Clean, scalable Next.js and React builds your team can extend with confidence.",
    points: ["Reusable components", "Tailwind CSS styling", "Performance tuned"],
    timeline: "3 – 6 weeks",
    price: "From $2,400",
  },
  {
    slug: "responsive-design",
    href: "/services/responsive-design",
    title: "Responsive Design",
    Icon: Smartphone,
    text: "Every page adapts cleanly to phones, tablets and wide desktops.",
    points: ["Mobile-first approach", "Cross-browser testing", "Touch-friendly UI"],
    timeline: "1 – 2 weeks",
    price: "From $600",
  },
  {
    slug: "seo-optimization",
    href: "/services/seo-optimization",
    title: "SEO Optimization",
    Icon: Search,
    text: "Semantic structure and fast pages that help you get found in search.",
    points: ["Technical SEO setup", "Meta and schema markup", "Core Web Vitals"],
    timeline: "1 – 3 weeks",
    price: "From $500",
  },
  {
    slug: "launch-deployment",
    href: "/services/launch-deployment",
    title: "Launch & Deployment",
    Icon: Rocket,
    text: "We take your site from finished design to live, secure and monitored.",
    points: ["Hosting setup", "Domain and SSL", "Analytics integration"],
    timeline: "2 – 5 days",
    price: "From $300",
  },
  {
    slug: "support-maintenance",
    href: "/services/support-maintenance",
    title: "Support & Maintenance",
    Icon: Headphones,
    text: "Ongoing updates and quick help so your site keeps running smoothly.",
    points: ["Bug fixes", "Content updates", "Priority response"],
    timeline: "Ongoing, monthly",
    price: "From $99 / month",
  },
];
