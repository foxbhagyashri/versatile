import type { Metadata } from "next";
import { Headphones } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Support & Maintenance – DesignHub",
  description: "Ongoing updates and quick help so your site keeps running smoothly.",
  alternates: { canonical: "/services/support-maintenance" },
  openGraph: {
    title: "Support & Maintenance – DesignHub",
    description: "Ongoing updates and quick help so your site keeps running smoothly.",
    url: "/services/support-maintenance",
    type: "website",
  },
};

export default function SupportMaintenancePage() {
  return (
    <ServiceDetailView
      slug="support-maintenance"
      title="Support & Maintenance"
      Icon={Headphones}
      text="Ongoing updates and quick help so your site keeps running smoothly."
      overview={[
        "Websites need care after launch. Our plans cover updates, fixes and small improvements, so you are never stuck.",
        "You get a direct contact and a clear response time instead of a ticket queue.",
      ]}
      includes={[
        { title: "Bug fixes", text: "Issues investigated and resolved quickly." },
        { title: "Content updates", text: "Text, image and page changes handled for you." },
        { title: "Dependency updates", text: "Packages and security patches kept current." },
        { title: "Priority response", text: "Fast replies when something urgent comes up." },
      ]}
      deliverables={["Monthly update log", "Backup checks", "Performance report", "Direct support channel"]}
      tech={["Git", "Dependabot", "Uptime monitoring", "Slack or email"]}
      timeline="Ongoing, monthly"
      price="From $99 / month"
      faqs={[
        { q: "Can I cancel anytime?", a: "Yes. Plans are monthly with no long-term contract." },
        {
          q: "What is the response time?",
          a: "Normal requests within one business day. Urgent issues sooner on priority plans.",
        },
      ]}
    />
  );
}
