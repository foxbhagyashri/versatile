import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Marquee from "./_components/Marquee";
import Wordmark from "./_components/Wordmark";
import TechStack from "./_components/TechStack";
import CoreFeatures from "./_components/CoreFeatures";
import WhyDesignHub from "./_components/WhyDesignHub";
import Blog from "./_components/Blog";
import Components from "./_components/Components";
import Footer from "./_components/Footer";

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
        {/* <Components /> */}
      </main>
      <Footer />
    </>
  );
}
