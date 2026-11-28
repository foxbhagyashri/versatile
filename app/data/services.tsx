import {
    CodeXml,
    Headphones,
    Palette,
    Rocket,
    Search,
    Smartphone,
    type LucideIcon,
} from "lucide-react";

export type Service = {
    slug: string;
    title: string;
    Icon: LucideIcon;
    text: string; // short, used on cards
    points: string[]; // short bullets, used on cards
    overview: string[]; // paragraphs on the detail page
    includes: { title: string; text: string }[];
    deliverables: string[];
    tech: string[];
    timeline: string;
    price: string;
    faqs: { q: string; a: string }[];
};

export const services: Service[] = [
    {
        slug: "website-design",
        title: "Website Design",
        Icon: Palette,
        text: "Modern, conversion-focused layouts that match your brand from the first scroll.",
        points: ["Custom UI design", "Design system and tokens", "Motion and interactions"],
        overview: [
            "We design websites that look distinctive and guide visitors toward action. Every layout starts from your goals and audience, not from a generic template.",
            "You receive a complete design system, so new pages stay consistent long after launch.",
        ],
        includes: [
            { title: "UI & layout design", text: "Wireframes and high-fidelity pages for every key screen." },
            { title: "Design system", text: "Colors, type scale, spacing and reusable components." },
            { title: "Motion design", text: "Subtle interactions that make the site feel alive." },
            { title: "Brand alignment", text: "Visuals that match your logo, tone and audience." },
        ],
        deliverables: ["Figma source files", "Design tokens", "Component library", "Style guide"],
        tech: ["Figma", "Design tokens", "Lottie", "Accessibility checks"],
        timeline: "2 – 4 weeks",
        price: "From $1,200",
        faqs: [
            { q: "Do I get the source files?", a: "Yes. You receive the full Figma file and exported assets." },
            { q: "How many revision rounds are included?", a: "Two rounds of revisions are included, with more available if needed." },
        ],
    },
    {
        slug: "react-development",
        title: "React Development",
        Icon: CodeXml,
        text: "Clean, scalable Next.js and React builds your team can extend with confidence.",
        points: ["Reusable components", "Tailwind CSS styling", "Performance tuned"],
        overview: [
            "We turn designs into fast, maintainable Next.js applications with typed, reusable components.",
            "The code is organized for handover, so your team can keep building without untangling it first.",
        ],
        includes: [
            { title: "Component architecture", text: "Reusable, typed components with a clear folder structure." },
            { title: "Tailwind styling", text: "Consistent utility-based styling with shared design tokens." },
            { title: "Performance tuning", text: "Image, font and bundle optimization for fast loads." },
            { title: "CMS & API integration", text: "Connect your content source or backend services." },
        ],
        deliverables: ["Production-ready codebase", "Git repository", "README and setup guide", "Deployment config"],
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        timeline: "3 – 6 weeks",
        price: "From $2,400",
        faqs: [
            { q: "Can you work from our existing design?", a: "Yes. We can build from your Figma files or any approved design." },
            { q: "Will we own the code?", a: "Yes. The full codebase is yours at handover." },
        ],
    },
    {
        slug: "responsive-design",
        title: "Responsive Design",
        Icon: Smartphone,
        text: "Every page adapts cleanly to phones, tablets and wide desktops.",
        points: ["Mobile-first approach", "Cross-browser testing", "Touch-friendly UI"],
        overview: [
            "More than half of web traffic is on phones, so we design for small screens first and scale up.",
            "Each page is tested on real devices and the major browsers before it ships.",
        ],
        includes: [
            { title: "Mobile-first layouts", text: "Designed for small screens, then enhanced for larger ones." },
            { title: "Fluid typography", text: "Text and spacing that scale smoothly between breakpoints." },
            { title: "Touch-friendly UI", text: "Comfortable tap targets and gesture-safe navigation." },
            { title: "Device testing", text: "Checked on current Chrome, Safari, Firefox and Edge." },
        ],
        deliverables: ["Responsive templates", "Breakpoint guide", "Browser test report", "Fix list"],
        tech: ["CSS Grid", "Flexbox", "Container queries", "BrowserStack"],
        timeline: "1 – 2 weeks",
        price: "From $600",
        faqs: [
            { q: "Can you make an existing site responsive?", a: "Yes. We audit the current site and rebuild the layouts that break." },
            { q: "Which browsers do you test?", a: "The current versions of Chrome, Safari, Firefox and Edge." },
        ],
    },
    {
        slug: "seo-optimization",
        title: "SEO Optimization",
        Icon: Search,
        text: "Semantic structure and fast pages that help you get found in search.",
        points: ["Technical SEO setup", "Meta and schema markup", "Core Web Vitals"],
        overview: [
            "Good SEO starts with clean structure and fast pages. We fix the technical foundations so search engines can read and rank your site.",
            "We also set up the tracking you need to see what is working.",
        ],
        includes: [
            { title: "Technical audit", text: "Crawlability, indexing, redirects and site structure." },
            { title: "Metadata & schema", text: "Titles, descriptions, Open Graph and structured data." },
            { title: "Core Web Vitals", text: "Improve loading speed, stability and interactivity." },
            { title: "Analytics setup", text: "Search Console and analytics configured and verified." },
        ],
        deliverables: ["Audit report", "Fixed metadata", "Sitemap and robots.txt", "Tracking setup"],
        tech: ["Search Console", "Lighthouse", "Schema.org", "Analytics"],
        timeline: "1 – 3 weeks",
        price: "From $500",
        faqs: [
            { q: "Can you guarantee rankings?", a: "No one can. We guarantee a clean technical foundation and clear reporting." },
            { q: "Is ongoing SEO included?", a: "This service covers setup. Ongoing work is available as a monthly plan." },
        ],
    },
    {
        slug: "launch-deployment",
        title: "Launch & Deployment",
        Icon: Rocket,
        text: "We take your site from finished design to live, secure and monitored.",
        points: ["Hosting setup", "Domain and SSL", "Analytics integration"],
        overview: [
            "Launch day should be calm. We handle hosting, domains, security and a final checklist so nothing is missed.",
            "After go-live we monitor the site for the first days and fix anything that shows up.",
        ],
        includes: [
            { title: "Hosting setup", text: "Production hosting with automatic deploys from Git." },
            { title: "Domain & SSL", text: "DNS configuration and HTTPS certificates." },
            { title: "Pre-launch QA", text: "Forms, links, redirects and performance checked." },
            { title: "Post-launch monitoring", text: "Uptime and error monitoring in the first weeks." },
        ],
        deliverables: ["Live website", "Deployment pipeline", "Launch checklist", "Access handover"],
        tech: ["Vercel", "GitHub Actions", "Cloudflare", "Sentry"],
        timeline: "2 – 5 days",
        price: "From $300",
        faqs: [
            { q: "Do you need access to our domain?", a: "We need DNS access or a contact who can update records for us." },
            { q: "Can you migrate an existing site?", a: "Yes. We plan the move to avoid downtime and lost rankings." },
        ],
    },
    {
        slug: "support-maintenance",
        title: "Support & Maintenance",
        Icon: Headphones,
        text: "Ongoing updates and quick help so your site keeps running smoothly.",
        points: ["Bug fixes", "Content updates", "Priority response"],
        overview: [
            "Websites need care after launch. Our plans cover updates, fixes and small improvements, so you are never stuck.",
            "You get a direct contact and a clear response time instead of a ticket queue.",
        ],
        includes: [
            { title: "Bug fixes", text: "Issues investigated and resolved quickly." },
            { title: "Content updates", text: "Text, image and page changes handled for you." },
            { title: "Dependency updates", text: "Packages and security patches kept current." },
            { title: "Priority response", text: "Fast replies when something urgent comes up." },
        ],
        deliverables: ["Monthly update log", "Backup checks", "Performance report", "Direct support channel"],
        tech: ["Git", "Dependabot", "Uptime monitoring", "Slack or email"],
        timeline: "Ongoing, monthly",
        price: "From $99 / month",
        faqs: [
            { q: "Can I cancel anytime?", a: "Yes. Plans are monthly with no long-term contract." },
            { q: "What is the response time?", a: "Normal requests within one business day. Urgent issues sooner on priority plans." },
        ],
    },
];

export const process = [
    { title: "Discover", text: "We learn your goals, audience and constraints." },
    { title: "Plan", text: "We agree on scope, timeline and deliverables." },
    { title: "Build", text: "We work in stages and share progress for feedback." },
    { title: "Deliver", text: "Testing, handover and support after go-live." },
];