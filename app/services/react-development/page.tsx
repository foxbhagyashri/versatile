import type { Metadata } from "next";
import { CodeXml } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "React Development – DesignHub",
  description:
    "Clean, scalable Next.js and React builds your team can extend with confidence.",
  alternates: { canonical: "/services/react-development" },
  openGraph: {
    title: "React Development – DesignHub",
    description:
      "Clean, scalable Next.js and React builds your team can extend with confidence.",
    url: "/services/react-development",
    type: "website",
  },
};

export default function ReactDevelopmentPage() {
  return (
    <ServiceDetailView
      slug="react-development"
      title="React Development"
      Icon={CodeXml}
      text="Clean, scalable Next.js and React builds your team can extend with confidence."
      overview={[
        "We turn designs into fast, maintainable Next.js applications with typed, reusable components.",
        "The code is organized for handover, so your team can keep building without untangling it first.",
      ]}
      includes={[
        { title: "Component architecture", text: "Reusable, typed components with a clear folder structure." },
        { title: "Tailwind styling", text: "Consistent utility-based styling with shared design tokens." },
        { title: "Performance tuning", text: "Image, font and bundle optimization for fast loads." },
        { title: "CMS & API integration", text: "Connect your content source or backend services." },
      ]}
      deliverables={["Production-ready codebase", "Git repository", "README and setup guide", "Deployment config"]}
      tech={["Next.js", "React", "TypeScript", "Tailwind CSS"]}
      timeline="3 – 6 weeks"
      price="From $2,400"
      faqs={[
        {
          q: "Can you work from our existing design?",
          a: "Yes. We can build from your Figma files or any approved design.",
        },
        { q: "Will we own the code?", a: "Yes. The full codebase is yours at handover." },
      ]}
    />
  );
}
