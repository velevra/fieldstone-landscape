import type { Metadata } from "next";
import { CtaBand, Img, PageIntro, SectionLabel } from "@/components/ui";
import { PHOTOS, SERVICES } from "@/lib/data";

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
      <PageIntro title="Design, build and care, under one roof." label="Services" photo={PHOTOS.stoneWall}>
        <p>
          Most projects combine a few of these. We price everything as one fixed quote after a free walkthrough, so you
          never juggle separate contractors.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <ul className="border-t border-ink">
          {SERVICES.map((s, i) => (
            <li
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 gap-8 border-b border-rule py-12 md:grid-cols-[0.75fr_1.25fr] lg:grid-cols-[0.6fr_1fr_1fr] lg:gap-12"
            >
              <div className="zoom-group overflow-hidden bg-rule" style={{ aspectRatio: 4 / 3 }}>
                <Img photo={s.photo} ratio={4 / 3} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 35vw, 100vw" />
              </div>
              <div>
                <p className="label text-clay">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="display mt-3 text-[2.4rem] leading-tight">{s.name}</h2>
                <p className="label mt-3 text-ink">{s.from}</p>
                <p className="mt-5 text-lg leading-relaxed text-stone">{s.body}</p>
              </div>
              <ul className="self-end border-t border-rule md:col-start-2 lg:col-start-auto">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-center justify-between gap-4 border-b border-rule py-3.5 leading-snug">
                    {x}
                    <span aria-hidden="true" className="text-clay">
                      +
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sheet py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionLabel n="→">Garden care plans</SectionLabel>
          <h2 className="display mt-6 max-w-2xl text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]">Keep it the way we built it.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone">
            Prices for a typical yard up to 3,000 sq ft. Month to month, cancel anytime.
          </p>
          <ul className="mt-14 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3">
            {care.map((c) => (
              <li key={c.name} className={`flex flex-col p-8 sm:p-10 ${c.pick ? "bg-ink text-sheet" : "bg-sheet"}`}>
                <div className="flex items-center justify-between">
                  <h3 className="label">{c.name}</h3>
                  {c.pick && <span className="label bg-pollen px-2.5 py-1 text-ink">Most chosen</span>}
                </div>
                <p className="display mt-10 text-6xl">
                  {c.price}
                  <span className={`label ml-3 ${c.pick ? "text-sheet/60" : "text-stone"}`}>{c.note}</span>
                </p>
                <ul className={`mt-8 border-t ${c.pick ? "border-sheet/20 text-sheet/85" : "border-rule text-ink"}`}>
                  {c.items.map((x) => (
                    <li key={x} className={`border-b py-3 ${c.pick ? "border-sheet/20" : "border-rule"}`}>
                      {x}
                    </li>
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
