import type { Metadata } from "next";
import { MousePointerClick } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "PPC Management – DesignHub",
  description:
    "Data-driven pay-per-click management focused on lowering acquisition costs and scaling ROI.",
  alternates: { canonical: "/services/ppc-management" },
  openGraph: {
    title: "PPC Management – DesignHub",
    description:
      "Data-driven pay-per-click management focused on lowering acquisition costs and scaling ROI.",
    url: "/services/ppc-management",
    type: "website",
  },
};

export default function PpcManagementPage() {
  return (
    <ServiceDetailView
      slug="ppc-management"
      title="PPC Management"
      Icon={MousePointerClick}
      text="Data-driven pay-per-click management focused on lowering acquisition costs and scaling ROI."
      overview={[
        "Profitable paid acquisition requires continuous testing, smart bidding and landing page alignment. We manage your cross-channel PPC spend with clear cost-per-lead targets.",
        "Weekly bid adjustments, ad copy experiments and funnel analysis keep return on ad spend climbing.",
      ]}
      includes={[
        { title: "Bid & budget control", text: "Shift spend toward the highest-converting keywords and audiences." },
        { title: "A/B ad & landing tests", text: "Test headlines, offers and CTAs to lift conversion rates." },
        { title: "Multi-platform reach", text: "Coordinate Google Search, Meta Ads and retargeting funnels." },
        { title: "ROI & CPA reporting", text: "Weekly metrics focused on cost per lead and return on ad spend." },
      ]}
      deliverables={["PPC strategy roadmap", "Split-test schedule", "Conversion funnel tracking", "Weekly ROI dashboard"]}
      tech={["Google Ads", "Meta Ads Manager", "Looker Studio", "Tag Manager"]}
      timeline="Ongoing, monthly"
      price="From $500 / month"
      faqs={[
        { q: "How is PPC Management different from a one-time setup?", a: "It includes continuous weekly optimization, bid tuning, A/B testing and budget reallocation." },
        { q: "What minimum ad budget do you recommend?", a: "We work with budgets starting around $500/month and scale as cost-per-lead targets are met." },
      ]}
    />
  );
}
