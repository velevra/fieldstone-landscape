"use client";

import { useState } from "react";

type Item = { id: string; name: string; note: string; monthly?: boolean; price: (sqft: number) => number };

const ITEMS: Item[] = [
  { id: "design", name: "Landscape design", note: "Scaled plan & plant list", price: (s) => 650 + s * 0.08 },
  { id: "planting", name: "Planting & gardens", note: "Low-water, layered beds", price: (s) => 1400 + s * 0.55 },
  { id: "hardscape", name: "Patio or stone path", note: "Flagstone, pavers, gravel", price: () => 4800 },
  { id: "irrigation", name: "Drip irrigation", note: "New zones, smart controller", price: (s) => 850 + s * 0.32 },
  { id: "sod", name: "New lawn", note: "Remove old lawn, lay sod", price: (s) => s * 0.5 * 2.1 },
  { id: "care", name: "Garden care", note: "Bi-weekly visits", monthly: true, price: (s) => 200 + s * 0.016 },
];

const usd = (n: number) => `$${(Math.round(n / 50) * 50).toLocaleString("en-US")}`;

export default function Estimator() {
  const [size, setSize] = useState(2500);
  const [picked, setPicked] = useState<string[]>(["design", "planting"]);
  const chosen = ITEMS.filter((i) => picked.includes(i.id));
  const once = chosen.filter((i) => !i.monthly).reduce((t, i) => t + i.price(size), 0);
  const monthly = chosen.filter((i) => i.monthly).reduce((t, i) => t + i.price(size), 0);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="grid overflow-hidden rounded-[22px] border border-rule bg-sheet lg:grid-cols-[1.3fr_0.7fr]">
      <div className="p-6 sm:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="yard" className="text-lg font-medium">
            Yard size
          </label>
          <output htmlFor="yard" className="font-serif text-3xl tracking-[-0.02em] tabular-nums">
            {size.toLocaleString("en-US")} <span className="font-sans text-base text-stone">sq ft</span>
          </output>
        </div>
        <input
          id="yard"
          type="range"
          min={500}
          max={8000}
          step={250}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="mt-5 w-full accent-[#2f4a35]"
        />
        <p className="mt-2 text-sm text-stone">A typical front yard is 1,000–2,000 sq ft. Front and back together is often 4,000 or more.</p>

        <fieldset className="mt-10">
          <legend className="text-lg font-medium">What would you like done?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ITEMS.map((i) => {
              const on = picked.includes(i.id);
              return (
                <label
                  key={i.id}
                  className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition-colors ${
                    on ? "border-moss bg-paper" : "border-rule hover:border-sage"
                  }`}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(i.id)} className="mt-1 h-4 w-4 accent-[#2f4a35]" />
                  <span>
                    <span className="block font-medium">{i.name}</span>
                    <span className="block text-sm text-stone">{i.note}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between gap-10 bg-ink p-6 text-paper sm:p-10" aria-live="polite">
        <div>
          <p className="text-sm text-paper/60">Your ballpark estimate</p>
          {chosen.length === 0 ? (
            <p className="mt-4 text-lg text-paper/70">Pick at least one service.</p>
          ) : (
            <dl className="mt-5 space-y-7">
              {once > 0 && (
                <div>
                  <dt className="text-sm text-paper/60">Project</dt>
                  <dd className="mt-1 font-serif text-[2.6rem] leading-none tracking-[-0.02em] tabular-nums">
                    {usd(once * 0.9)}–{usd(once * 1.15)}
                  </dd>
                </div>
              )}
              {monthly > 0 && (
                <div>
                  <dt className="text-sm text-paper/60">Ongoing care</dt>
                  <dd className="mt-1 font-serif text-[2.6rem] leading-none tracking-[-0.02em] tabular-nums">
                    {usd(monthly)}
                    <span className="ml-1 font-sans text-base text-paper/60">/ month</span>
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>
        <div>
          <p className="text-sm leading-relaxed text-paper/60">
            Final prices depend on slope, soil and access. We confirm everything with a fixed quote after a free
            walkthrough.
          </p>
          <a
            href="#walkthrough"
            className="mt-5 flex h-12 items-center justify-center rounded-full bg-pollen text-[15px] font-medium text-ink transition-colors hover:bg-[#e2b947]"
          >
            Book a free walkthrough
          </a>
        </div>
      </div>
    </div>
  );
}
