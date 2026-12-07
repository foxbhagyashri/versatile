import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import PageShell from "../_components/PageShell";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us – DesignHub",
  description: "Get in touch with the DesignHub team. We reply within one business day.",
  alternates: { canonical: "/contact" },
};

type Info = { title: string; value: string; href?: string; Icon: LucideIcon };

const info: Info[] = [
  { title: "Email", value: "hello@designhub.com", href: "mailto:hello@designhub.com", Icon: Mail },
  { title: "Phone", value: "+91 94044 29155", href: "tel:+919404429155", Icon: Phone },
  { title: "Office", value: "Your Street, Your City, India", Icon: MapPin },
  { title: "Hours", value: "Mon – Fri, 9:00 – 18:00", Icon: Clock },
];

export default function ContactPage() {
  return (
    <PageShell
      badge="Contact"
      title="Let’s talk about your project"
      subtitle="Questions, custom work or support? Send a message and we’ll reply within one business day."
    >
      <section className="px-4 pb-14 pt-6 sm:px-6 lg:px-[72px]">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* Info */}
          <div className="space-y-5">
            {info.map(({ title, value, href, Icon }) => (
              <div
                key={title}
                className="group flex items-center gap-5 rounded-[28px] border border-[#dce4f5] bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,30,94,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#eb0205]/40 hover:bg-white"
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px] bg-[#eef2fb] text-[#001e5e] ring-1 ring-[#dce4f5] transition-all duration-300 group-hover:bg-[#eb0205] group-hover:text-white">
                  <Icon size={28} strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#eb0205]">
                    {title}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block break-words text-[18px] font-bold text-[#001e5e] hover:text-[#eb0205]"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-[18px] font-bold text-[#001e5e]">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}