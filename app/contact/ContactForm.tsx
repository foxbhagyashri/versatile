"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

const subjects = [
  "General question",
  "Template customization",
  "Pricing",
  "Support",
  "Partnership",
];

const field =
  "w-full rounded-2xl border border-[#dce4f5] bg-white px-5 py-4 text-[16px] font-medium text-[#001e5e] outline-none transition placeholder:text-[#8a99b8] focus:border-[#eb0205] focus:ring-4 focus:ring-[#eb0205]/15";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(json.error || "Something went wrong.");

      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="grid place-items-center rounded-[36px] border border-[#dce4f5] bg-white p-10 text-center shadow-[0_10px_40px_rgba(0,30,94,0.10)] sm:p-14">
        <CheckCircle2 size={56} className="text-[#eb0205]" />
        <h2 className="mt-6 font-display text-[32px] font-bold text-[#001e5e]">
          Message sent!
        </h2>
        <p className="mt-3 max-w-sm text-[17px] font-medium text-[#4a5878]">
          Thanks for reaching out. We&rsquo;ll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 rounded-full bg-[#001e5e] px-7 py-3.5 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#072a7a]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[36px] border border-[#dce4f5] bg-white p-6 shadow-[0_10px_40px_rgba(0,30,94,0.10)] sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] font-extrabold text-[#001e5e]">
            Full name
          </label>
          <input id="name" name="name" required minLength={2} placeholder="Jane Doe" className={field} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-[14px] font-extrabold text-[#001e5e]">
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="jane@example.com" className={field} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className="mb-2 block text-[14px] font-extrabold text-[#001e5e]">
            Subject
          </label>
          <select id="subject" name="subject" defaultValue={subjects[0]} className={field}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-[14px] font-extrabold text-[#001e5e]">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            rows={6}
            placeholder="Tell us a bit about your project..."
            className={`${field} resize-y`}
          />
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 text-[15px] font-semibold text-[#eb0205]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "sending" ? "Sending..." : "Send message"}
        <Send size={18} />
      </button>
    </form>
  );
}