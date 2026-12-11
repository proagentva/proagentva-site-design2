import Hero from "@/components/site/sections/Hero";
import ProofStrip from "@/components/site/sections/ProofStrip";
import ServicesD2 from "@/components/site/sections/ServicesD2";
import Testimonials from "@/components/site/sections/Testimonials";
import CaseHighlights from "@/components/site/sections/CaseHighlights";
import HowItWorks from "@/components/site/sections/HowItWorks";
import Pricing from "@/components/site/sections/Pricing";
import FaqD2 from "@/components/site/sections/FaqD2";
import WhoNotFor from "@/components/site/sections/WhoNotFor";
import Team from "@/components/site/sections/Team";
import ContactSection from "@/components/site/sections/ContactSection";
import PageShell from "@/components/site/PageShell";
import usePageMeta from "@/hooks/usePageMeta";
import { FAQ } from "@/content/faq";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  usePageMeta({
    title: "Real Estate Cold Callers & Virtual Assistants | Pro Agent VA Services",
    description:
      "Trained cold callers who book seller appointments for U.S. wholesalers, investors and agents — plus data, ads, automation and admin. From $433/mo.",
    path: "/",
    schema: faqSchema,
  });

  return (
    <PageShell autoLight={false}>
      <Hero />
      <ProofStrip />
      <ServicesD2 />
      <div className="theme-light">
        <Testimonials />
      </div>
      <CaseHighlights />
      <div className="theme-light">
        <HowItWorks />
      </div>
      <div className="theme-soft">
        <Pricing />
      </div>
      <FaqD2 />
      <div className="theme-soft">
        <WhoNotFor />
      </div>
      <div className="theme-light">
        <Team />
      </div>
      <ContactSection />
    </PageShell>
  );
}
