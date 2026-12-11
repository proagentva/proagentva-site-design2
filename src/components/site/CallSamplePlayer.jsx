import { useRef, useState } from "react";
import { Play, Pause, Headphones } from "lucide-react";
import { CALL_SAMPLES } from "@/content/claims";

export default function CallSamplePlayer() {
  const [active, setActive] = useState(null);
  const audio = useRef(null);

  const toggle = (i) => {
    const el = audio.current;
    if (!el) return;
    if (active === i) {
      el.pause();
      setActive(null);
      return;
    }
    el.src = CALL_SAMPLES[i].src;
    el.play();
    setActive(i);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#15214A] p-5 sm:p-6">
      <div className="flex items-center gap-2 text-sm font-semibold text-[#5BB8F5]">
        <Headphones className="h-4 w-4" /> Hear our callers
      </div>
      {CALL_SAMPLES.length === 0 ? (
        <div className="mt-4 space-y-3">
          {["Seller agrees to a walkthrough", "Handling “I'm not interested”", "Booking a callback with a motivated seller"].map((t) => (
            <div key={t} className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white/70">
                <Play className="h-4 w-4" />
              </span>
              <span className="text-sm text-white/85">{t}</span>
            </div>
          ))}
          <p className="text-xs text-[#8C97BA]">Real call recordings coming soon.</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <audio ref={audio} onEnded={() => setActive(null)} preload="none" />
          {CALL_SAMPLES.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => toggle(i)}
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-left hover:border-white/25"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FF6A00] text-white">
                {active === i ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </span>
              <span className="flex-1 text-sm text-white/90">{c.title}</span>
              <span className="text-xs text-[#8C97BA]">{c.length}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
