import { ChevronDown } from "lucide-react";
import { FAQ } from "@/content/faq";
import { wrap } from "../ui";

export default function FaqD2() {
  return (
    <section id="faq" className="theme-light py-20 sm:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <p className="text-sm font-semibold text-[#005BC4]">Before you book</p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#14183A] sm:text-4xl">Straight answers</h2>
          <p className="mt-4 text-[#4A5275]">What investors usually ask us about working with an offshore team.</p>
        </div>
        <div className="divide-y divide-[#E1E6F0] border-y border-[#E1E6F0]">
          {FAQ.map((f, i) => (
            <details key={f.q} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#14183A]">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-[#6B7391] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-[#4A5275]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
