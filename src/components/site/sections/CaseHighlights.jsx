import { ArrowRight } from "lucide-react";
import { wrap } from "../ui";

const cases = [
  {
    tag: "Home buying · Executive Pro Home Buyers",
    title: "From bottlenecked to booming",
    rows: [
      ["Monthly leads", "~80", "300+"],
      ["Response time", "Delayed", "Seconds"],
      ["Deals closed", "—", "13+ in one quarter"],
    ],
  },
  {
    tag: "Wholesaling · paid marketing",
    title: "$20K in ads → $150K+ in commissions",
    rows: [
      ["Marketing spend", "", "$20,000"],
      ["Cost per qualified lead", "", "$15–25"],
      ["Return", "", "7.5x"],
    ],
  },
];

export default function CaseHighlights() {
  return (
    <section className="theme-soft py-20 sm:py-24">
      <div className={wrap}>
        <p className="text-sm font-semibold text-[#005BC4]">Case studies</p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#14183A] sm:text-4xl">Results, with the numbers</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cases.map((c) => (
            <div key={c.title} className="rounded-2xl border border-[#E1E6F0] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7391]">{c.tag}</p>
              <h3 className="mt-2 font-heading text-xl font-bold text-[#14183A]">{c.title}</h3>
              <table className="mt-5 w-full text-sm">
                <tbody>
                  {c.rows.map(([label, before, after]) => (
                    <tr key={label} className="border-t border-[#E1E6F0]">
                      <td className="py-2.5 text-[#4A5275]">{label}</td>
                      <td className="py-2.5 text-right text-[#6B7391]">{before}</td>
                      <td className="py-2.5 text-right font-semibold text-[#1F8F35]">{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <a href="/case-studies" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#005BC4] hover:underline">
          Read the full case studies <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
