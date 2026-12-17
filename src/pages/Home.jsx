import PageShell from "@/components/site/PageShell";
import Hero from "@/components/site/sections/Hero";
import LogoStrip from "@/components/site/sections/LogoStrip";
import Challenge from "@/components/site/sections/Challenge";
import Solution from "@/components/site/sections/Solution";
import WhoWeServe from "@/components/site/sections/WhoWeServe";
import WhoNotFor from "@/components/site/sections/WhoNotFor";
import WhatWeDo from "@/components/site/sections/WhatWeDo";
import ServiceDeepDives from "@/components/site/sections/ServiceDeepDives";
import WhyUs from "@/components/site/sections/WhyUs";
import Testimonials from "@/components/site/sections/Testimonials";
import Impact from "@/components/site/sections/Impact";
import HowItWorks from "@/components/site/sections/HowItWorks";
import Team from "@/components/site/sections/Team";
import CostCalculator from "@/components/site/sections/CostCalculator";
import Pricing from "@/components/site/sections/Pricing";
import ContactSection from "@/components/site/sections/ContactSection";
import usePageMeta from "@/hooks/usePageMeta";

// Design 5: Design 1's homepage content in Design 2's navy/white style,
// plus the cost slider and contact block from Design 3.
export default function Home() {
  usePageMeta({
    title: "Real Estate Virtual Assistants & Growth Team | Pro Agent VA Services",
    description:
      "Cold calling, data services, web & SEO, paid ads, and AI automation — the back-office engine that lets agents, investors, and wholesalers focus on closing deals.",
    path: "/",
  });

  return (
    <PageShell autoLight={false}>
      <Hero />
      <div className="theme-light"><LogoStrip /></div>
      <div className="theme-soft"><Challenge /></div>
      <div className="theme-light"><Solution /></div>
      <div className="theme-soft"><WhoWeServe /></div>
      <div className="theme-light"><WhoNotFor /></div>
      <div className="theme-soft"><WhatWeDo /></div>
      <div className="theme-soft"><ServiceDeepDives /></div>
      <div className="theme-light"><WhyUs /></div>
      <div className="theme-soft"><Testimonials /></div>
      <Impact />
      <div className="theme-soft"><HowItWorks /></div>
      <div className="theme-light"><Team /></div>
      <CostCalculator />
      <div className="theme-light"><Pricing /></div>
      <ContactSection />
    </PageShell>
  );
}
