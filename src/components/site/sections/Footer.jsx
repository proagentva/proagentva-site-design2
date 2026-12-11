import { Mail, MapPin, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import Logo from "../Logo";
import { wrap } from "../ui";
import PhoneLink from "../PhoneLink";
import { PHONES, EMAIL, ADDRESS, SERVICES } from "@/lib/contact";

const quickLinks = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/proagentva", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61572432755587", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/proagentva/", icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCLtMaDt2ZKnwnO-tdz6ogbw", icon: Youtube },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#0B1229]">
      <div className={`${wrap} py-16`}>
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <Logo variant="stacked" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#C6CEE6]">
              Growth support built for U.S. real estate professionals.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-[#FF6A00]/50 hover:text-[#FF6A00]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6CEE6]">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} data-cursor className="text-sm text-white/80 transition-colors hover:text-[#FF6A00]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6CEE6]">Services</p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((l) => (
                <li key={l.href}>
                  <a href={l.href} data-cursor className="text-sm text-white/80 transition-colors hover:text-[#FF6A00]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6CEE6]">Legal</p>
            <ul className="mt-5 space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} data-cursor className="text-sm text-white/80 transition-colors hover:text-[#FF6A00]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6CEE6]">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {PHONES.map((p) => (
                <li key={p.tel}>
                  <PhoneLink phone={p} />
                </li>
              ))}
              <li>
                <a href={`mailto:${EMAIL}`} data-cursor className="inline-flex items-center gap-2 transition-colors hover:text-[#FF6A00]">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF6A00]" /> {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A00]" />
                <span>{ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-sm text-[#8C97BA]">© 2026 Pro Agent VA Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
