import type { Metadata } from "next";
import { CtaBand, PageIntro } from "@/components/ui";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Landscape design, stonework, planting, irrigation, lawns and garden care in the San Fernando Valley.",
};

const care = [
  { name: "Monthly", price: "$160", note: "per month", items: ["One visit a month", "Pruning & weeding", "Irrigation check"] },
  { name: "Bi-weekly", price: "$240", note: "per month", items: ["Two visits a month", "Mowing & edging", "Pruning & weeding", "Irrigation check"], pick: true },
  { name: "Weekly", price: "$380", note: "per month", items: ["Four visits a month", "Mowing & edging", "Pruning & weeding", "Seasonal cleanups included"] },
];

export default function Services() {
  return (
    <>
      <PageIntro title="Design, build and care, under one roof.">
        <p>
          Most projects combine a few of these. We price everything as one fixed quote after a free walkthrough, so you
          never juggle separate contractors.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <ul className="border-t border-ink">
          {SERVICES.map((s) => (
            <li
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 gap-6 border-b border-rule py-12 lg:grid-cols-[1fr_1.25fr_0.9fr] lg:gap-12"
            >
              <div>
                <h2 className="font-serif text-[2rem] leading-tight tracking-[-0.02em]">{s.name}</h2>
                <p className="mt-2 text-[15px] font-medium text-moss">{s.from}</p>
              </div>
              <p className="text-lg leading-relaxed text-stone">{s.body}</p>
              <ul className="space-y-2.5">
                {s.includes.map((i) => (
                  <li key={i} className="flex gap-3 leading-snug">
                    <svg viewBox="0 0 16 16" className="mt-1 h-3.5 w-3.5 shrink-0 text-fern" aria-hidden="true">
                      <path d="M2.5 8.5 6 12l7.5-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sheet py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 className="max-w-2xl font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
            Garden care plans
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone">
            Prices for a typical yard up to 3,000 sq ft. Month to month, cancel anytime.
          </p>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {care.map((c) => (
              <li
                key={c.name}
                className={`flex flex-col rounded-[22px] border p-8 ${c.pick ? "border-ink bg-ink text-paper" : "border-rule bg-paper"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">{c.name}</h3>
                  {c.pick && <span className="rounded-full bg-pollen px-3 py-1 text-xs font-medium text-ink">Most chosen</span>}
                </div>
                <p className="mt-6 font-serif text-5xl tracking-[-0.03em]">
                  {c.price}
                  <span className={`ml-2 font-sans text-base ${c.pick ? "text-paper/60" : "text-stone"}`}>{c.note}</span>
                </p>
                <ul className={`mt-7 space-y-2.5 border-t pt-6 ${c.pick ? "border-paper/15 text-paper/85" : "border-rule text-ink"}`}>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
