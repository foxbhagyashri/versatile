import type { Metadata } from "next";
import { Search } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "SEO Optimization – DesignHub",
  description: "Semantic structure and fast pages that help you get found in search.",
  alternates: { canonical: "/services/seo-optimization" },
  openGraph: {
    title: "SEO Optimization – DesignHub",
    description: "Semantic structure and fast pages that help you get found in search.",
    url: "/services/seo-optimization",
    type: "website",
  },
};

export default function SeoOptimizationPage() {
  return (
    <ServiceDetailView
      slug="seo-optimization"
      title="SEO Optimization"
      Icon={Search}
      text="Semantic structure and fast pages that help you get found in search."
      overview={[
        "Good SEO starts with clean structure and fast pages. We fix the technical foundations so search engines can read and rank your site.",
        "We also set up the tracking you need to see what is working.",
      ]}
      includes={[
        { title: "Technical audit", text: "Crawlability, indexing, redirects and site structure." },
        { title: "Metadata & schema", text: "Titles, descriptions, Open Graph and structured data." },
        { title: "Core Web Vitals", text: "Improve loading speed, stability and interactivity." },
        { title: "Analytics setup", text: "Search Console and analytics configured and verified." },
      ]}
      deliverables={["Audit report", "Fixed metadata", "Sitemap and robots.txt", "Tracking setup"]}
      tech={["Search Console", "Lighthouse", "Schema.org", "Analytics"]}
      timeline="1 – 3 weeks"
      price="From $500"
      faqs={[
        {
          q: "Can you guarantee rankings?",
          a: "No one can. We guarantee a clean technical foundation and clear reporting.",
        },
        {
          q: "Is ongoing SEO included?",
          a: "This service covers setup. Ongoing work is available as a monthly plan.",
        },
      ]}
    />
  );
}
