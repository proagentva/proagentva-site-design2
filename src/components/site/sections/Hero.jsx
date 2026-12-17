import { ArrowRight } from "lucide-react";
import { wrap, btnOrange, btnGhost } from "../ui";

const services = ["Cold Calling", "Data Services", "Web & SEO", "PPC & Meta Ads", "AI Automations", "Admin & Bookkeeping"];

// Design 5: Design 1's hero content, set in Design 2's navy style (no motion effects).
export default function Hero() {
  return (
    <section id="home" className="relative bg-[#0E1733] pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className={wrap}>
        <h1 className="inline-flex rounded-full bg-[#16305E] px-3 py-1 text-xs font-semibold text-[#8FD0FA]">
          Real Estate Virtual Assistants for U.S. Investors, Agents &amp; Wholesalers
        </h1>
        <p className="mt-6 font-heading text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl">
          Your growth
          <br />
          partner
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#C6CEE6] sm:text-xl">
          Cold calling, data services, web &amp; SEO, paid ads, and AI automation — the back-office engine that lets agents,
          investors, and wholesalers focus on closing deals.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className={btnOrange}>
            Schedule a Discovery Call <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#services" className={btnGhost}>
            See our services
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {services.map((s) => (
            <li key={s} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/85">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
