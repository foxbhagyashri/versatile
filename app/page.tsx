import type { Metadata } from "next";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Marquee from "./_components/Marquee";
import Wordmark from "./_components/Wordmark";
import CoreFeatures from "./_components/CoreFeatures";
import GrowthModel from "./_components/GrowthModel";
import HomeServicesSolutions from "./_components/HomeServicesSolutions";
import TechStack from "./_components/TechStack";
import WhyDesignHub from "./_components/WhyDesignHub";
import LocalFaqCta from "./_components/LocalFaqCta";
import Blog from "./_components/Blog";
import Footer from "./_components/Footer";

export const metadata: Metadata = {
  title:
    "Versatile Advertising – Digital Marketing Company in Akurdi, Pune",
  description:
    "Full-stack digital marketing company in Pune, based in Akurdi–PCMC, with 9+ years of expertise and 200+ clients served. SEO, Social Media Marketing, Google Ads, Website Development & Designing.",
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Versatile Advertising – Digital Marketing Company in Akurdi, Pune",
    description:
      "Full-stack digital marketing company in Akurdi–PCMC, Pune helping your business get real leads, not just clicks.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Wordmark />
        <CoreFeatures />
        <GrowthModel />
        <HomeServicesSolutions />
        <TechStack />
        <WhyDesignHub />
        <LocalFaqCta />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
