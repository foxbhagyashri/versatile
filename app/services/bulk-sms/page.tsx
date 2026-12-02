import type { Metadata } from "next";
import { MessageSquare } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Bulk SMS – DesignHub",
  description:
    "Fast, reliable promotional and transactional SMS delivery with DLT-compliant templates.",
  alternates: { canonical: "/services/bulk-sms" },
  openGraph: {
    title: "Bulk SMS – DesignHub",
    description:
      "Fast, reliable promotional and transactional SMS delivery with DLT-compliant templates.",
    url: "/services/bulk-sms",
    type: "website",
  },
};

export default function BulkSmsPage() {
  return (
    <ServiceDetailView
      slug="bulk-sms"
      title="Bulk SMS"
      Icon={MessageSquare}
      text="Fast, reliable promotional and transactional SMS delivery with DLT-compliant templates."
      overview={[
        "Reach thousands of customers in seconds with high-deliverability SMS routes. Whether you need promotional offers, OTPs or order alerts, messages land directly in the inbox without requiring internet access.",
        "We handle sender ID setup, DLT template registration and API integration for automated triggers.",
      ]}
      includes={[
        { title: "Promotional & transactional", text: "Separate high-priority routes for offers, alerts and OTPs." },
        { title: "DLT compliance support", text: "Help with entity, header and template approvals." },
        { title: "API & panel access", text: "Send via web dashboard or integrate with your CRM/app." },
        { title: "Delivery analytics", text: "Real-time delivery status, click tracking and campaign logs." },
      ]}
      deliverables={["Approved sender ID", "DLT-registered templates", "Web & API access", "Delivery reports"]}
      tech={["SMPP / HTTP API", "DLT Portal", "Unicode SMS", "Shortlinks"]}
      timeline="24 – 48 hours setup"
      price="From $150 / pack"
      faqs={[
        { q: "Do you assist with DLT registration?", a: "Yes. We guide you through entity registration, sender header creation and template approval." },
        { q: "Can we integrate Bulk SMS with our website or CRM?", a: "Yes. We provide simple REST APIs and webhook support for automated alerts and OTPs." },
      ]}
    />
  );
}
