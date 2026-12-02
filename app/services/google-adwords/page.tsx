import type { Metadata } from "next";
import { Megaphone } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Google Adwords – DesignHub",
  description:
    "High-intent search, display and YouTube ad campaigns built to capture ready buyers.",
  alternates: { canonical: "/services/google-adwords" },
  openGraph: {
    title: "Google Adwords – DesignHub",
    description:
      "High-intent search, display and YouTube ad campaigns built to capture ready buyers.",
    url: "/services/google-adwords",
    type: "website",
  },
};

export default function GoogleAdwordsPage() {
  return (
    <ServiceDetailView
      slug="google-adwords"
      title="Google Adwords"
      Icon={Megaphone}
      text="High-intent search, display and YouTube ad campaigns built to capture ready buyers."
      overview={[
        "Reach customers at the exact moment they search for your product or service on Google. We structure tightly themed ad groups with negative keywords to eliminate wasted spend.",
        "Every campaign is paired with conversion tracking for calls, form leads and purchases.",
      ]}
      includes={[
        { title: "Search campaigns", text: "High-intent keyword targeting with responsive search ads." },
        { title: "Display & remarketing", text: "Bring back past visitors across Google's display network." },
        { title: "Negative keyword hygiene", text: "Block irrelevant search terms so budget goes to real buyers." },
        { title: "Conversion tracking", text: "Track calls, WhatsApp clicks and enquiry form submissions." },
      ]}
      deliverables={["Account & campaign structure", "Ad copy variations", "Conversion tags", "Monthly performance report"]}
      tech={["Google Ads", "Google Tag Manager", "GA4", "Keyword Planner"]}
      timeline="3 – 5 days setup"
      price="From $450 / month"
      faqs={[
        { q: "Will I own my Google Ads account?", a: "Yes. Campaigns run in your own Google Ads account with full billing transparency." },
        { q: "Can you optimize an existing ad account?", a: "Yes. We audit existing campaigns to cut wasted spend and improve quality scores." },
      ]}
    />
  );
}
