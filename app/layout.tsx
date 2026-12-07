
import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import EnquiryProvider from "./_components/EnquiryProvider";
import FloatingContact from "./_components/FloatingContact";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Versatile Advertising – Digital Marketing Company in Akurdi, Pune",
  description:
    "Full-stack digital marketing company in Akurdi–PCMC, Pune with 9+ years of expertise and 200+ clients served.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <EnquiryProvider>{children}</EnquiryProvider>
        <FloatingContact />
      </body>
    </html>
  );
}
