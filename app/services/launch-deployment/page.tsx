import type { Metadata } from "next";
import { Rocket } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Launch & Deployment – DesignHub",
  description: "We take your site from finished design to live, secure and monitored.",
  alternates: { canonical: "/services/launch-deployment" },
  openGraph: {
    title: "Launch & Deployment – DesignHub",
    description: "We take your site from finished design to live, secure and monitored.",
    url: "/services/launch-deployment",
    type: "website",
  },
};

export default function LaunchDeploymentPage() {
  return (
    <ServiceDetailView
      slug="launch-deployment"
      title="Launch & Deployment"
      Icon={Rocket}
      text="We take your site from finished design to live, secure and monitored."
      overview={[
        "Launch day should be calm. We handle hosting, domains, security and a final checklist so nothing is missed.",
        "After go-live we monitor the site for the first days and fix anything that shows up.",
      ]}
      includes={[
        { title: "Hosting setup", text: "Production hosting with automatic deploys from Git." },
        { title: "Domain & SSL", text: "DNS configuration and HTTPS certificates." },
        { title: "Pre-launch QA", text: "Forms, links, redirects and performance checked." },
        { title: "Post-launch monitoring", text: "Uptime and error monitoring in the first weeks." },
      ]}
      deliverables={["Live website", "Deployment pipeline", "Launch checklist", "Access handover"]}
      tech={["Vercel", "GitHub Actions", "Cloudflare", "Sentry"]}
      timeline="2 – 5 days"
      price="From $300"
      faqs={[
        {
          q: "Do you need access to our domain?",
          a: "We need DNS access or a contact who can update records for us.",
        },
        {
          q: "Can you migrate an existing site?",
          a: "Yes. We plan the move to avoid downtime and lost rankings.",
        },
      ]}
    />
  );
}
