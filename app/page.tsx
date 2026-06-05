import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

const Stats = dynamic(() => import("@/components/Stats"));
const Features = dynamic(() => import("@/components/Features"));
const DemoGrid = dynamic(() => import("@/components/DemoGrid"));
const Showcase = dynamic(() => import("@/components/Showcase"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const CTASection = dynamic(() => import("@/components/CTASection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <DemoGrid />
      <Showcase />
      <Pricing />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
