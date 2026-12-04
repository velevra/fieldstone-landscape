import type { Metadata } from "next";
import { CtaBand, PageIntro, Sheet } from "@/components/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our work",
  description: "Selected garden and landscape projects across the San Fernando Valley.",
};

export default function Work() {
  return (
    <>
      <PageIntro title="Selected projects">
        <p>
          Every project starts as a drawing like these. Here are a few, with what we built and how long it took.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <ul className="space-y-24 sm:space-y-32">
          {PROJECTS.map((p, i) => (
            <li
              key={p.slug}
              id={p.slug}
              className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"
            >
              <Sheet project={p} sheet={`L-${i + 1}`} className={i % 2 ? "lg:order-2" : ""} />
              <div>
                <p className="text-[15px] text-stone">{p.place}</p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.025em]">
                  {p.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-stone">{p.summary}</p>
                <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-rule py-5 text-[15px]">
                  {[
                    ["Scope", p.scope.split(" · ").length + " services"],
                    ["Area", p.size],
                    ["Build time", p.weeks],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm text-stone">{k}</dt>
                      <dd className="mt-1 font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-snug">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pollen" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-stone">{p.scope}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
