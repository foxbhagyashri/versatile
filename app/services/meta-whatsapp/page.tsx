import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Meta WhatsApp – DesignHub",
  description:
    "Official WhatsApp Business API automation for broadcasts, alerts, catalogs and customer support.",
  alternates: { canonical: "/services/meta-whatsapp" },
  openGraph: {
    title: "Meta WhatsApp – DesignHub",
    description:
      "Official WhatsApp Business API automation for broadcasts, alerts, catalogs and customer support.",
    url: "/services/meta-whatsapp",
    type: "website",
  },
};

export default function MetaWhatsappPage() {
  return (
    <ServiceDetailView
      slug="meta-whatsapp"
      title="Meta WhatsApp"
      Icon={MessageCircle}
      text="Official WhatsApp Business API automation for broadcasts, alerts, catalogs and customer support."
      overview={[
        "Connect with customers on the messaging app they check every day using the official Meta WhatsApp Business API. Send approved broadcasts, order updates, reminders and interactive product catalogs at scale.",
        "We set up your Meta Business Manager, green-tick verification support, automated chatbot flows and multi-agent inbox.",
      ]}
      includes={[
        { title: "Official Meta API setup", text: "Compliant WhatsApp Business API onboarding and template approvals." },
        { title: "Broadcast campaigns", text: "Send media-rich offers with quick-reply and CTA buttons." },
        { title: "Automated chatbots", text: "Instant lead qualification, FAQs and appointment booking flows." },
        { title: "CRM & team inbox", text: "Route replies to support agents and sync leads with your CRM." },
      ]}
      deliverables={["Connected WhatsApp API", "Approved message templates", "Chatbot flow setup", "Campaign analytics"]}
      tech={["Meta Cloud API", "WhatsApp Business", "Webhooks", "CRM Sync"]}
      timeline="3 – 7 days setup"
      price="From $350 / month"
      faqs={[
        { q: "Is this powered by the official Meta WhatsApp API?", a: "Yes. We only use official Meta-approved Cloud API connections so your number stays safe and compliant." },
        { q: "Can we send promotional broadcasts with images and buttons?", a: "Yes. Approved marketing templates support images, videos, PDFs and interactive action buttons." },
      ]}
    />
  );
}
