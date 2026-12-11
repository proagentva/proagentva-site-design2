import { Phone, CalendarCheck } from "lucide-react";
import { US_PHONE } from "@/lib/contact";

// Fixed bottom bar on phones and tablets: one tap to call or to book.
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/10 bg-[#0E1733] p-3 lg:hidden">
      <a
        href={`tel:${US_PHONE.tel}`}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 py-3 text-sm font-semibold text-white"
      >
        <Phone className="h-4 w-4" /> Call us
      </a>
      <a href="/#contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] py-3 text-sm font-semibold text-white">
        <CalendarCheck className="h-4 w-4" /> Book a call
      </a>
    </div>
  );
}
