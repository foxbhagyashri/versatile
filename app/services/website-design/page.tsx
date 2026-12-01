import type { Metadata } from "next";
import { Palette } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Website Design – DesignHub",
  description:
    "Modern, conversion-focused layouts that match your brand from the first scroll.",
  alternates: { canonical: "/services/website-design" },
  openGraph: {
    title: "Website Design – DesignHub",
    description:
      "Modern, conversion-focused layouts that match your brand from the first scroll.",
    url: "/services/website-design",
    type: "website",
  },
};

export default function WebsiteDesignPage() {
  return (
    <ServiceDetailView
      slug="website-design"
      title="Website Design"
      Icon={Palette}
      text="Modern, conversion-focused layouts that match your brand from the first scroll."
      overview={[
        "We design websites that look distinctive and guide visitors toward action. Every layout starts from your goals and audience, not from a generic template.",
        "You receive a complete design system, so new pages stay consistent long after launch.",
      ]}
      includes={[
        { title: "UI & layout design", text: "Wireframes and high-fidelity pages for every key screen." },
        { title: "Design system", text: "Colors, type scale, spacing and reusable components." },
        { title: "Motion design", text: "Subtle interactions that make the site feel alive." },
        { title: "Brand alignment", text: "Visuals that match your logo, tone and audience." },
      ]}
      deliverables={["Figma source files", "Design tokens", "Component library", "Style guide"]}
      tech={["Figma", "Design tokens", "Lottie", "Accessibility checks"]}
      timeline="2 – 4 weeks"
      price="From $1,200"
      faqs={[
        { q: "Do I get the source files?", a: "Yes. You receive the full Figma file and exported assets." },
        {
          q: "How many revision rounds are included?",
          a: "Two rounds of revisions are included, with more available if needed.",
        },
      ]}
    />
  );
}
