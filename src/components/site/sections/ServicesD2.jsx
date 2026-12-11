import { PhoneCall, Database, Globe, Megaphone, Workflow, Calculator, ArrowRight, Check } from "lucide-react";
import { wrap, btnOrange } from "../ui";

const addOns = [
  { icon: Database, title: "Data management", body: "List building, skip tracing and clean CRM records.", href: "/services/data-management" },
  { icon: Megaphone, title: "Meta & PPC ads", body: "Seller-lead campaigns at a predictable cost per lead.", href: "/services/meta-ppc-ads" },
  { icon: Workflow, title: "AI automations", body: "Instant follow-up, lead routing and CRM workflows.", href: "/services/automations" },
  { icon: Globe, title: "Web & SEO", body: "Sites that rank and turn searchers into leads.", href: "/services/web-seo" },
  { icon: Calculator, title: "Admin & bookkeeping", body: "Data entry, invoicing and audit-ready books.", href: "/services/admin-bookkeeping" },
];

export default function ServicesD2() {
  return (
    <section id="services" className="theme-soft py-20 sm:py-24">
      <div className={wrap}>
        <p className="text-sm font-semibold text-[#005BC4]">What we do</p>
        <h2 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-[#14183A] sm:text-4xl">
          Start with outbound. Add the rest when you're ready.
        </h2>

        <div className="mt-10 grid gap-8 rounded-2xl border border-[#E1E6F0] bg-white p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E6] px-3 py-1 text-xs font-semibold text-[#B44A00]">
              <PhoneCall className="h-3.5 w-3.5" /> Core service
            </div>
            <h3 className="mt-4 font-heading text-2xl font-bold text-[#14183A] sm:text-3xl">Lead generation & cold calling</h3>
            <p className="mt-3 text-[#4A5275]">
              Trained callers work your lists, qualify motivated sellers and book appointments straight into your calendar. Every
              conversation is logged in your CRM.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="/services/lead-generation-cold-calling" className={btnOrange}>
                How it works <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-sm text-[#4A5275]">From $433/mo · 20 hrs/week</span>
            </div>
          </div>
          <ul className="space-y-3 self-center">
            {["Prospecting from your buy box", "Cold calling with proven scripts", "Lead qualification and scoring", "Appointments booked on your calendar", "Daily call notes in your CRM"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[#14183A]">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1F8F35]" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {addOns.map((a) => (
            <a key={a.href} href={a.href} className="group rounded-xl border border-[#E1E6F0] bg-white p-5 transition-colors hover:border-[#005BC4]">
              <a.icon className="h-5 w-5 text-[#005BC4]" />
              <p className="mt-3 font-semibold text-[#14183A]">{a.title}</p>
              <p className="mt-1 text-sm leading-snug text-[#4A5275]">{a.body}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
