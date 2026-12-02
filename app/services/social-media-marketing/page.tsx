import type { Metadata } from "next";
import { Share2 } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Social Media Marketing – DesignHub",
  description:
    "Targeted campaigns, creative content and community growth across Instagram, Facebook and LinkedIn.",
  alternates: { canonical: "/services/social-media-marketing" },
  openGraph: {
    title: "Social Media Marketing – DesignHub",
    description:
      "Targeted campaigns, creative content and community growth across Instagram, Facebook and LinkedIn.",
    url: "/services/social-media-marketing",
    type: "website",
  },
};

export default function SocialMediaMarketingPage() {
  return (
    <ServiceDetailView
      slug="social-media-marketing"
      title="Social Media Marketing"
      Icon={Share2}
      text="Targeted campaigns, creative content and community growth across Instagram, Facebook and LinkedIn."
      overview={[
        "Build a consistent brand presence that turns scrollers into qualified leads. We plan, design and publish content tailored to each social platform.",
        "Alongside organic growth, we run targeted Meta and LinkedIn ad campaigns tracked directly to inquiries and sales.",
      ]}
      includes={[
        { title: "Content calendar", text: "Monthly reels, carousels and posts planned around your offers." },
        { title: "Creative design", text: "On-brand graphics, short-form video edits and copywriting." },
        { title: "Paid social ads", text: "Audience targeting, retargeting and budget pacing on Meta." },
        { title: "Analytics & reporting", text: "Clear monthly breakdown of reach, engagement and leads." },
      ]}
      deliverables={["Monthly content calendar", "Ad & post creatives", "Audience setup", "Performance report"]}
      tech={["Meta Business Suite", "Instagram", "Facebook Ads", "LinkedIn"]}
      timeline="Ongoing, monthly"
      price="From $400 / month"
      faqs={[
        { q: "Which platforms do you manage?", a: "Instagram, Facebook, LinkedIn and YouTube Shorts based on where your audience is active." },
        { q: "Is ad spend included in the fee?", a: "Management covers strategy, creatives and optimization; ad spend is paid directly to the ad platform." },
      ]}
    />
  );
}
