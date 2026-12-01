import type { Metadata } from "next";
import { Smartphone } from "lucide-react";
import ServiceDetailView from "../../_components/ServiceDetailView";

export const metadata: Metadata = {
  title: "Responsive Design – DesignHub",
  description: "Every page adapts cleanly to phones, tablets and wide desktops.",
  alternates: { canonical: "/services/responsive-design" },
  openGraph: {
    title: "Responsive Design – DesignHub",
    description: "Every page adapts cleanly to phones, tablets and wide desktops.",
    url: "/services/responsive-design",
    type: "website",
  },
};

export default function ResponsiveDesignPage() {
  return (
    <ServiceDetailView
      slug="responsive-design"
      title="Responsive Design"
      Icon={Smartphone}
      text="Every page adapts cleanly to phones, tablets and wide desktops."
      overview={[
        "More than half of web traffic is on phones, so we design for small screens first and scale up.",
        "Each page is tested on real devices and the major browsers before it ships.",
      ]}
      includes={[
        { title: "Mobile-first layouts", text: "Designed for small screens, then enhanced for larger ones." },
        { title: "Fluid typography", text: "Text and spacing that scale smoothly between breakpoints." },
        { title: "Touch-friendly UI", text: "Comfortable tap targets and gesture-safe navigation." },
        { title: "Device testing", text: "Checked on current Chrome, Safari, Firefox and Edge." },
      ]}
      deliverables={["Responsive templates", "Breakpoint guide", "Browser test report", "Fix list"]}
      tech={["CSS Grid", "Flexbox", "Container queries", "BrowserStack"]}
      timeline="1 – 2 weeks"
      price="From $600"
      faqs={[
        {
          q: "Can you make an existing site responsive?",
          a: "Yes. We audit the current site and rebuild the layouts that break.",
        },
        { q: "Which browsers do you test?", a: "The current versions of Chrome, Safari, Firefox and Edge." },
      ]}
    />
  );
}
