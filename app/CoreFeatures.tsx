"use client";

import { useState } from "react";
import { Code2, FileText, House, SlidersHorizontal, Smartphone } from "lucide-react";

const features = [
  {
    title: "10 Homepages",
    Icon: House,
    text: "Choose from 10 unique homepage layouts crafted for different industries and creative styles.",
  },
  {
    title: "90+ Innerpages",
    Icon: FileText,
    text: "Ready-made inner pages including About, Contact, Blog, Services, and more for fast project delivery.",
  },
  {
    title: "Fully Responsive",
    Icon: Smartphone,
    text: "Every layout adapts cleanly to phones, tablets and desktops without extra work.",
  },
  {
    title: "Clean Code",
    Icon: Code2,
    text: "Well-structured, documented code that is easy to read, extend and hand over to a team.",
  },
  {
    title: "Easy Customization",
    Icon: SlidersHorizontal,
    text: "Change colors, fonts and spacing from a few variables instead of editing every file.",
  },
];

export default function CoreFeatures() {
  const [active, setActive] = useState(0);

  return (
    <section className="cf" id="features">
      <div className="cf-left">
        <span className="cf-badge">Core Features</span>
        <h2>Best Startup &amp; SaaS Landing Page Templates</h2>
        <p>
          Launch your startup with premium SaaS Landing Page Templates,
          Multipurpose Business HTML Templates, and Creative Agency React
          Templates.
        </p>
        <div className="cf-count">
          <span className="cf-dot" />
          <span>05 Homepages</span>
        </div>
      </div>

      <ul className="cf-list">
        {features.map(({ title, Icon, text }, i) => (
          <li
            key={title}
            className={`cf-card ${i === active ? "is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
          >
            <span className="cf-icon">
              <Icon size={52} strokeWidth={1.4} />
            </span>
            <div>
              <span className="cf-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
