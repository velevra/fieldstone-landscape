import Link from "next/link";
import { CtaBand, ButtonLink, Sheet } from "@/components/ui";
import Plan from "@/components/Plan";
import { AREAS, PROJECTS, SERVICES, STEPS } from "@/lib/data";

const promises = [
  ["A drawing before a shovel", "You see a scaled plan of your new yard, with every plant and paver, before any work begins."],
  ["One fixed price", "The number in your quote is the number on your invoice. If we underestimate, that's on us."],
  ["The same crew throughout", "One foreman and crew from the first day to the final walkthrough, and they clean up every evening."],
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-5-6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  const hero = PROJECTS[0];
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:pt-20 lg:pb-28">
        <div>
          <p className="text-[15px] text-stone">Landscape design &amp; build in the San Fernando Valley</p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.98] font-normal tracking-[-0.035em]">
            Gardens designed to be lived in.
          </h1>
          <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-stone">
            We design, build and care for outdoor spaces, from a single front yard to a full backyard rebuild. Every
            project starts with a drawing and a fixed price.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/estimate">Get a free estimate</ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>
        <Sheet project={hero} animate sheet="L-1" />
      </section>

      {/* Promises */}
      <section className="border-y border-rule bg-sheet">
        <ul className="mx-auto grid max-w-[1240px] divide-y divide-rule px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {promises.map(([t, b]) => (
            <li key={t} className="py-10 md:px-10 md:first:pl-0 md:last:pr-0">
              <h2 className="font-serif text-2xl tracking-[-0.015em]">{t}</h2>
              <p className="mt-3 leading-relaxed text-stone">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
            Everything outside, handled by one team.
          </h2>
          <Link href="/services" className="inline-flex items-center gap-2 text-[15px] font-medium text-moss hover:text-ink">
            All services <Arrow />
          </Link>
        </div>
        <ul className="mt-14 border-t border-rule">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services#${s.slug}`}
                className="group grid gap-2 border-b border-rule py-7 transition-colors sm:grid-cols-[1fr_1.4fr_auto] sm:items-baseline sm:gap-10"
              >
                <span className="font-serif text-[1.7rem] tracking-[-0.015em] transition-colors group-hover:text-moss">{s.name}</span>
                <span className="leading-relaxed text-stone">{s.short}</span>
                <span className="flex items-center gap-3 text-[15px] text-ink">
                  {s.from}
                  <span className="text-stone transition-transform group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Work */}
      <section className="bg-sheet py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
              Recent projects
            </h2>
            <Link href="/work" className="inline-flex items-center gap-2 text-[15px] font-medium text-moss hover:text-ink">
              See all projects <Arrow />
            </Link>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-2">
            {PROJECTS.slice(1, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/work#${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[22px] border border-rule bg-paper p-3 transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-50px_rgba(23,38,28,0.5)]">
                    <Plan plan={p.plan} annotate={false} title={`Site plan for ${p.title}`} className="h-auto w-full rounded-[14px]" />
                  </div>
                  <p className="mt-5 text-sm text-stone">
                    {p.place} · {p.scope}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl tracking-[-0.015em] group-hover:text-moss">{p.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-2xl font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
          How a project comes together
        </h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-ink pt-6">
              <span className="font-serif text-lg text-fern">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-stone">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Area */}
      <section className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="grid gap-8 rounded-[22px] border border-rule bg-sheet p-8 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <h2 className="font-serif text-3xl tracking-[-0.02em]">Where we work</h2>
          <ul className="flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <li key={a} className="rounded-full border border-rule bg-paper px-4 py-1.5 text-[15px] text-ink">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
