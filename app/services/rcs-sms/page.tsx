import type { Metadata } from "next";
import { Smartphone } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "RCS SMS – DesignHub",
  description:
    "Rich interactive mobile messaging with verified sender branding, carousels and action buttons.",
  alternates: { canonical: "/services/rcs-sms" },
  openGraph: {
    title: "RCS SMS – DesignHub",
    description:
      "Rich interactive mobile messaging with verified sender branding, carousels and action buttons.",
    url: "/services/rcs-sms",
    type: "website",
  },
};

export default function RcsSmsPage() {
  return (
    <ServiceDetailView
      slug="rcs-sms"
      title="RCS SMS"
      Icon={Smartphone}
      text="Rich interactive mobile messaging with verified sender branding, carousels and action buttons."
      overview={[
        "Upgrade plain text alerts into rich, app-like experiences directly inside the native Android Messages app. Display your verified brand name, logo, product carousels and one-tap call or link buttons.",
        "With read receipts and interactive replies, RCS drives significantly higher engagement than standard SMS.",
      ]}
      includes={[
        { title: "Verified brand profile", text: "Display your logo, brand colors and verified badge on every message." },
        { title: "Rich cards & carousels", text: "Showcase multiple products, offers or images in swipeable cards." },
        { title: "Suggested actions", text: "Add tap-to-call, open URL, calendar and quick-reply buttons." },
        { title: "SMS fallback", text: "Automatic SMS fallback for devices without RCS support." },
      ]}
      deliverables={["Verified RCS agent", "Rich card templates", "Campaign dashboard", "Engagement & read reports"]}
      tech={["Google Jibe / RCS", "Rich Media Cards", "REST API", "SMS Fallback"]}
      timeline="3 – 5 days setup"
      price="From $300 / month"
      faqs={[
        { q: "What happens if a user's phone doesn't support RCS?", a: "Messages can automatically fall back to standard SMS so delivery is never missed." },
        { q: "Can we track read rates and button clicks?", a: "Yes. RCS provides delivery, read receipts and per-button click analytics." },
      ]}
    />
  );
}
