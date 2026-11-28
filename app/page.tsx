import Header from "./Header";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Wordmark from "./Wordmark";
import TechStack from "./TechStack";
import CoreFeatures from "./CoreFeatures";
import WhyDesignHub from "./WhyDesignHub";
import Blog from "./Blog";
import Components from "./Components";
import Footer from "./Footer";
import AboutPage from "./AboutPage";


const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Demos", href: "/#demos" },
  { label: "Features", href: "/#features" },
  { label: "Why", href: "/#why" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Blog", href: "/#blog" },
  // ...Domain and Widgets stay the same
];



export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Wordmark />
        <TechStack />
        <CoreFeatures />
        <WhyDesignHub />
        <Blog />
        <Components />
      </main>
      <Footer />
    </>
  );
}
