import { ArrowRight, Check } from "lucide-react";
import CallSamplePlayer from "../CallSamplePlayer";
import { wrap, btnOrange, btnGhost } from "../ui";
import { CLAIMS } from "@/content/claims";

const points = [
  `Callers live in ${CLAIMS.timeToLive}`,
  `Working ${CLAIMS.hoursCoverage.split(" (")[0]}`,
  "No long-term lock-in",
];

export default function Hero() {
  return (
    <section id="home" className="relative bg-[#0E1733] pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]`}>
        <div>
          <p className="inline-flex rounded-full bg-[#16305E] px-3 py-1 text-xs font-semibold text-[#8FD0FA]">
            For U.S. real estate wholesalers, investors and agents
          </p>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Real estate cold callers who <span className="text-[#FFA23D]">book seller appointments</span> for you
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#C6CEE6]">
            A trained outbound team — callers, data and follow-up — plugged into your CRM. From{" "}
            <strong className="font-semibold text-white">$433/mo</strong>, about {CLAIMS.ourRate} vs {CLAIMS.usHireRate} for a U.S.
            hire.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#7EE38A]" /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className={btnOrange}>
              Book a discovery call <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/pricing" className={btnGhost}>
              See pricing
            </a>
          </div>
        </div>
        <CallSamplePlayer />
      </div>
    </section>
  );
}
