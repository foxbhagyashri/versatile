import {
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Search,
  Share2,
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
    slug: "social-media-marketing",
    href: "/services/social-media-marketing",
    title: "Social Media Marketing",
    Icon: Share2,
    text: "Targeted campaigns, creative content and community growth across Instagram, Facebook and LinkedIn.",
    points: ["Content calendar & creatives", "Paid social campaigns", "Monthly performance reports"],
    timeline: "Ongoing, monthly",
    price: "From $400 / month",
  },
  {
    slug: "search-engine-optimization",
    href: "/services/search-engine-optimization",
    title: "Search Engine Optimization",
    Icon: Search,
    text: "Technical SEO, keyword strategy and on-page optimization that improve organic visibility.",
    points: ["Keyword & competitor audit", "On-page & technical SEO", "Search Console tracking"],
    timeline: "Ongoing, monthly",
    price: "From $500 / month",
  },
  {
    slug: "google-adwords",
    href: "/services/google-adwords",
    title: "Google Adwords",
    Icon: Megaphone,
    text: "High-intent search, display and YouTube ad campaigns built to capture ready buyers.",
    points: ["Search & display campaigns", "Ad copy & keyword bidding", "Conversion tracking setup"],
    timeline: "3 – 5 days setup",
    price: "From $450 / month",
  },
  {
    slug: "ppc-management",
    href: "/services/ppc-management",
    title: "PPC Management",
    Icon: MousePointerClick,
    text: "Data-driven pay-per-click management focused on lowering acquisition costs and scaling ROI.",
    points: ["Bid & budget optimization", "A/B landing & ad testing", "Weekly ROI reporting"],
    timeline: "Ongoing, monthly",
    price: "From $500 / month",
  },
  {
    slug: "bulk-sms",
    href: "/services/bulk-sms",
    title: "Bulk SMS",
    Icon: MessageSquare,
    text: "Fast, reliable promotional and transactional SMS delivery with DLT-compliant templates.",
    points: ["Promotional & OTP routes", "DLT template registration", "Real-time delivery reports"],
    timeline: "24 – 48 hours setup",
    price: "From $150 / pack",
  },
  {
    slug: "rcs-sms",
    href: "/services/rcs-sms",
    title: "RCS SMS",
    Icon: Smartphone,
    text: "Rich interactive mobile messaging with verified sender branding, carousels and action buttons.",
    points: ["Verified brand sender ID", "Rich cards & carousels", "Interactive CTA buttons"],
    timeline: "3 – 5 days setup",
    price: "From $300 / month",
  },
  {
    slug: "meta-whatsapp",
    href: "/services/meta-whatsapp",
    title: "Meta WhatsApp",
    Icon: MessageCircle,
    text: "Official WhatsApp Business API automation for broadcasts, alerts, catalogs and customer support.",
    points: ["Official Meta API setup", "Broadcast & template flows", "Chatbot & CRM integration"],
    timeline: "3 – 7 days setup",
    price: "From $350 / month",
  },
];
