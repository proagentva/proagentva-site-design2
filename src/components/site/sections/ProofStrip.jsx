import { wrap } from "../ui";

const stats = [
  { value: "300+", label: "leads a month for one client, up from ~80", color: "#005BC4" },
  { value: "7.5x", label: "return: $20K in ads → $150K+ in commissions", color: "#005BC4" },
  { value: "13+", label: "deals closed in one quarter", color: "#1F8F35" },
  { value: "400K+", label: "calls made by our team", color: "#1F8F35" },
];

const clients = [
  "Executive Pro Home Buyers",
  "Taylor Made Property Solutions",
  "US Real Estate Wholesaler",
  "Executive Home Group",
  "Vista Property Solutions",
];

export default function ProofStrip() {
  return (
    <section className="theme-light border-b border-[#E1E6F0] py-14">
      <div className={wrap}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value} className="rounded-xl border border-[#E1E6F0] p-5">
              <p className="font-heading text-3xl font-bold sm:text-4xl" style={{ color: s.color }}>
                {s.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-[#4A5275]">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#6B7391]">
          Trusted by real estate operators across the U.S.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-semibold text-[#2F2A6B]">
          {clients.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
