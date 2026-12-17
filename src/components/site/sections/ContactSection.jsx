import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import ScrollReveal from "../ScrollReveal";
import Flag from "../Flag";
import { PHONES, EMAIL } from "@/lib/contact";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange } from "../ui";
import { trackConversion } from "@/lib/analytics";

const businessTypes = ["Agent/Broker", "Investor", "Wholesaler", "Other"];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business_type: "", message: "" });
  const [status, setStatus] = useState("idle");

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          cc: "hello@proagentva.com",
          subject: `New Lead: ${form.name} (${form.business_type})`,
          from_name: "Pro Agent VA Services — Website",
          name: form.name,
          email: form.email,
          phone: form.phone || "—",
          business_type: form.business_type,
          message: form.message || "—",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Submission failed");
      setStatus("success");
      trackConversion("contact_form_submitted");
      setForm({ name: "", email: "", phone: "", business_type: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="theme-soft relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 80% 20%, rgba(255,106,0,0.10), transparent 70%)" }}
      />
      <div className={`${wrap} relative`}>
        {/* Design 5: contact block from Design 3 — one navy card with every way to reach us. */}
        <div className="grid items-center gap-10 rounded-3xl bg-[#0E1733] p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-[#FFFFFF] sm:text-5xl">
              Book your discovery call.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#C5CAE3]">
              A focused 30 minutes to map your growth. We'll walk through your market, current pipeline, and the right mix of
              cold calling, data, marketing, and automation for your business.
            </p>
          </div>
          <div className="grid gap-3">
            <a
              href="https://calendly.com/proagentva/30min"
              className="flex items-center justify-between rounded-lg bg-[#FF6A00] px-5 py-4 font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E25D00]"
            >
              Book a discovery call <span className="hidden text-sm font-normal text-[#FFE7D6] sm:inline">30 minutes</span>
            </a>
            {PHONES.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="flex items-center justify-between rounded-lg bg-[#1C2860] px-5 py-4 font-semibold text-[#FFFFFF] transition-colors hover:bg-[#25336F]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Flag country={p.country} /> {p.label}
                </span>
                <span className="text-sm font-normal text-[#C5CAE3]">{p.display}</span>
              </a>
            ))}
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center justify-between rounded-lg bg-[#1C2860] px-5 py-4 font-semibold text-[#FFFFFF] transition-colors hover:bg-[#25336F]"
            >
              Email <span className="text-sm font-normal text-[#C5CAE3]">{EMAIL}</span>
            </a>
          </div>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#15214A] p-8 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-heading text-2xl font-semibold text-white">Prefer to write? Send us a message.</h3>
              <p className="text-sm text-[#C6CEE6]">We'll reply within one business day.</p>
            </div>

            {status === "success" ? (
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#FF6A00]/30 bg-[#FF6A00]/10 p-6">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-[#FF6A00]" />
                <div>
                  <p className="font-heading text-lg font-semibold text-white">Message received.</p>
                  <p className="text-sm text-[#C6CEE6]">Thanks for reaching out — our team will be in touch shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#C6CEE6]">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    className="border-white/10 bg-[#15214A] text-white placeholder:text-[#8C97BA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#C6CEE6]">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@business.com"
                    className="border-white/10 bg-[#15214A] text-white placeholder:text-[#8C97BA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#C6CEE6]">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="Optional"
                    className="border-white/10 bg-[#15214A] text-white placeholder:text-[#8C97BA]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business_type" className="text-[#C6CEE6]">Business Type</Label>
                  <Select name="business_type" value={form.business_type} onValueChange={(v) => update("business_type", v)}>
                    <SelectTrigger
                      id="business_type"
                      className="border-white/10 bg-[#15214A] text-white data-[placeholder]:text-[#8C97BA]"
                    >
                      <SelectValue placeholder="Select one" />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#15214A] text-white">
                      {businessTypes.map((b) => (
                        <SelectItem key={b} value={b} className="focus:bg-[#FF6A00]/15 focus:text-white">
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message" className="text-[#C6CEE6]">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Tell us about your goals..."
                    className="border-white/10 bg-[#15214A] text-white placeholder:text-[#8C97BA]"
                  />
                </div>
                {status === "error" && (
                  <p className="text-sm text-[#FF6A00] sm:col-span-2">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
                <div className="sm:col-span-2">
                  <MagneticButton type="submit" className={`${btnOrange} w-full sm:w-auto`}>
                    {status === "loading" ? "Sending..." : "Send Message"}
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}