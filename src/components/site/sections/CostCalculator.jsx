import { useState } from "react";
import { wrap } from "../ui";
import { CLAIMS } from "@/content/claims";

// Design 5: cost slider from Design 3. Our caller ≈ $5/hr (Starter: $433/mo for 20 hrs/wk).
const OUR_RATE = 5;
const US_LOW = 18; // CONFIRM with CLAIMS.usHireRate
const US_HIGH = 25;
const WEEKS_PER_MONTH = 4.33;

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

export default function CostCalculator() {
  const [hours, setHours] = useState(20);
  const ours = hours * WEEKS_PER_MONTH * OUR_RATE;
  const low = hours * WEEKS_PER_MONTH * US_LOW;
  const high = hours * WEEKS_PER_MONTH * US_HIGH;

  return (
    <section id="cost" className="theme-soft py-24 sm:py-28">
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-[#005BC4]">Cost</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#14183A] sm:text-4xl">What a caller costs</h2>
          </div>
          <p className="max-w-xl text-lg text-[#4A5275]">
            Move the slider to the hours you need. We compare against a U.S. hire at {CLAIMS.usHireRate} before payroll taxes and
            benefits.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div className="rounded-2xl border border-[#E1E6F0] bg-[#FFFFFF] p-7">
            <label htmlFor="hours" className="flex items-baseline justify-between font-semibold text-[#14183A]">
              Hours a week
              <output htmlFor="hours" className="font-heading text-3xl font-bold tabular-nums">
                {hours}
              </output>
            </label>
            <input
              id="hours"
              type="range"
              min="10"
              max="40"
              step="5"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="mt-5 w-full accent-[#005BC4]"
            />
            <div className="mt-1 flex justify-between text-sm text-[#6B7391]">
              <span>10</span>
              <span>20</span>
              <span>30</span>
              <span>40</span>
            </div>
            <p className="mt-5 text-sm text-[#6B7391]">Our caller rate is about $5 an hour (Starter: $433 a month for 20 hours a week).</p>
          </div>

          <div className="space-y-6" aria-live="polite">
            <div>
              <div className="mb-2 flex justify-between font-semibold text-[#14183A]">
                U.S. hire <span className="font-normal tabular-nums text-[#4A5275]">{money(low)}–{money(high).slice(1)} a month</span>
              </div>
              <div className="h-11 overflow-hidden rounded-lg bg-[#E3E9F1]">
                <div className="h-full rounded-lg bg-[#8C95AE]" style={{ width: "100%" }} />
              </div>
            </div>
            <div>
              <div className="mb-2 flex justify-between font-semibold text-[#14183A]">
                Pro Agent VA caller <span className="font-normal tabular-nums text-[#4A5275]">{money(ours)} a month</span>
              </div>
              <div className="h-11 overflow-hidden rounded-lg bg-[#E3E9F1]">
                <div className="h-full rounded-lg bg-[#005BC4] transition-[width] duration-300" style={{ width: `${(ours / high) * 100}%` }} />
              </div>
            </div>
            <p className="font-heading text-2xl font-bold text-[#14183A]">
              You keep{" "}
              <span className="tabular-nums text-[#1F8F35]">
                {money(low - ours)}–{money(high - ours).slice(1)}
              </span>{" "}
              a month.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
