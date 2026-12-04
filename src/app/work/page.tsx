import type { Metadata } from "next";
import { CtaBand, Img, PageIntro, Sheet } from "@/components/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our work",
  description: "Selected garden and landscape projects across the San Fernando Valley.",
};

export default function Work() {
  return (
    <>
      <PageIntro title="Selected projects" label="Our work">
        <p>Every project starts as a drawing, then becomes a yard. Here are a few, with the plan, what we built and how long it took.</p>
      </PageIntro>

      <ul>
        {PROJECTS.map((p, i) => (
          <li key={p.slug} id={p.slug} className="scroll-mt-24 border-b border-rule">
            <div className="relative h-[52vh] min-h-[320px] overflow-hidden sm:h-[72vh]">
              <Img photo={p.photo} priority={i === 0} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/70 to-transparent pt-24">
                <div className="mx-auto flex max-w-[1320px] items-end justify-between gap-6 px-5 pb-6 text-sheet sm:px-8 sm:pb-8">
                  <p className="label">
                    <span className="text-pollen">{String(i + 1).padStart(2, "0")}</span> · {p.place}
                  </p>
                  <p className="label text-sheet/80">{p.scope}</p>
                </div>
              </div>
            </div>

            <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
              <div>
                <h2 className="display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02]">{p.title}</h2>
                <p className="mt-6 text-lg leading-relaxed text-stone">{p.summary}</p>
                <dl className="mt-10 grid grid-cols-3 border-y border-rule">
                  {[
                    ["Scope", p.scope.split(" · ").length + " services"],
                    ["Area", p.size],
                    ["Build time", p.weeks],
                  ].map(([k, v]) => (
                    <div key={k} className="border-r border-rule py-5 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                      <dt className="label text-stone">{k}</dt>
                      <dd className="mt-2 font-serif text-xl">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-snug">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-clay" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Sheet project={p} sheet={`L-${i + 1}`} />
            </div>
          </li>
        ))}
      </ul>

      <CtaBand />
    </>
  );
}
