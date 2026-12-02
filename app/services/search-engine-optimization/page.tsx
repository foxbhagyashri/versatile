import type { Metadata } from "next";
import { Search } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Search Engine Optimization – DesignHub",
  description:
    "Technical SEO, keyword strategy and on-page optimization that improve organic visibility.",
  alternates: { canonical: "/services/search-engine-optimization" },
  openGraph: {
    title: "Search Engine Optimization – DesignHub",
    description:
      "Technical SEO, keyword strategy and on-page optimization that improve organic visibility.",
    url: "/services/search-engine-optimization",
    type: "website",
  },
};

export default function SearchEngineOptimizationPage() {
  return (
    <ServiceDetailView
      slug="search-engine-optimization"
      title="Search Engine Optimization"
      Icon={Search}
      text="Technical SEO, keyword strategy and on-page optimization that improve organic visibility."
      overview={[
        "Organic search brings consistent, high-intent traffic without paying for every click. We fix technical bottlenecks, structure pages around buyer keywords and build authority.",
        "Every update is measurable in Google Search Console and GA4 so you can track ranking and traffic gains.",
      ]}
      includes={[
        { title: "Technical SEO audit", text: "Crawlability, sitemaps, canonicals, redirects and Core Web Vitals." },
        { title: "Keyword research", text: "High-intent local and national search terms mapped to pages." },
        { title: "On-page optimization", text: "Titles, meta descriptions, headings, internal links and schema." },
        { title: "Local & search tracking", text: "Google Business Profile, Search Console and rank reporting." },
      ]}
      deliverables={["SEO audit report", "Keyword & page map", "On-page & schema updates", "Monthly ranking report"]}
      tech={["Google Search Console", "GA4", "Schema.org", "Lighthouse"]}
      timeline="Ongoing, monthly"
      price="From $500 / month"
      faqs={[
        { q: "How long does SEO take to show results?", a: "Technical fixes help within weeks, while competitive keyword rankings typically build over 3 to 6 months." },
        { q: "Do you handle local SEO too?", a: "Yes. We optimize location pages and Google Business Profiles for local search visibility." },
      ]}
    />
  );
}
