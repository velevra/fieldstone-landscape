import Link from "next/link";
import PlanExplorer from "@/components/PlanExplorer";
import { ButtonLink, CtaBand, Img, SectionLabel, TextLink } from "@/components/ui";
import { AREAS, PHOTOS, PROJECTS, STEPS } from "@/lib/data";

const promises = [
  ["A drawing before a shovel", "You see a scaled plan of your new yard, with every plant and paver, before any work begins."],
  ["One fixed price", "The number in your quote is the number on your invoice. If we underestimate, that's on us."],
  ["The same crew throughout", "One foreman and crew from the first day to the final walkthrough, and they clean up every evening."],
];

export default function Home() {
  const [first, second, third, fourth] = PROJECTS;
  return (
    <>
      {/* Hero: full-bleed photo, the header sits on top of it */}
      <section className="relative isolate -mt-[77px] flex min-h-[640px] items-end overflow-hidden bg-[#3a4030] text-sheet sm:h-[calc(100svh-36px)] sm:max-h-[980px]">
        <div className="absolute inset-0 -z-10">
          <Img photo={PHOTOS.hero} priority className="hero-photo" />
        </div>
        {/* Shade the photo so every line of text stays readable */}
        <div className="absolute inset-0 -z-10 bg-night/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/75 via-night/35 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/50 to-transparent" />
        <div className="absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-night/85 to-transparent" />

        <div className="mx-auto w-full max-w-[1320px] px-5 pt-40 pb-10 sm:px-8 sm:pb-14">
          <p className="label text-[13px] text-sheet [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">Landscape design &amp; build · San Fernando Valley</p>
          <h1 className="display mt-6 max-w-[14ch] text-[clamp(3.4rem,9vw,8.6rem)] leading-[0.9]">
            Gardens designed to be <em className="text-pollen">lived</em> in.
          </h1>
          <div className="mt-10 grid gap-8 border-t border-sheet/25 pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-md text-lg leading-relaxed text-sheet [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
              We design, build and care for outdoor spaces, from a single front yard to a full backyard rebuild. Every
              project starts with a drawing and a fixed price.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <ButtonLink href="/estimate" variant="light" className="min-w-64">
                Get a free estimate
              </ButtonLink>
              <TextLink href="/work" light>
                See our work
              </TextLink>
            </div>
          </div>
          <dl className="mt-10 hidden grid-cols-4 border-t border-sheet/25 pt-6 md:grid">
            {[
              ["Since", "2014"],
              ["Gardens built", "140+"],
              ["Plant guarantee", "1 year"],
              ["Typical build", "3–9 weeks"],
            ].map(([k, v]) => (
              <div key={k} className="border-l border-sheet/25 pl-5 first:border-l-0 first:pl-0">
                <dt className="label text-[13px] text-sheet/90">{k}</dt>
                <dd className="display mt-1 text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Intro + promises, with a photo pair */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="flex flex-col">
            <SectionLabel n="01">The studio</SectionLabel>
            <p className="display mt-10 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08]">
              A small crew that plans before it digs, and plants for the Valley&apos;s{" "}
              <em className="text-moss">heat, clay and water bills.</em>
            </p>
            <ol className="mt-auto pt-14">
              {promises.map(([t, b], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-rule py-6 last:border-b">
                  <span className="label pt-1.5 text-clay">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em]">{t}</h2>
                    <p className="mt-2 leading-relaxed text-stone">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-[1fr_0.8fr] gap-4">
            <figure className="row-span-2">
              <div className="h-full min-h-[420px] overflow-hidden bg-rule">
                <Img photo={PHOTOS.stoneWall} sizes="(min-width: 1024px) 26vw, 55vw" />
              </div>
            </figure>
            <figure className="flex flex-col">
              <div className="aspect-[4/5] overflow-hidden bg-rule">
                <Img photo={PHOTOS.poppies} ratio={4 / 5} sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
              <figcaption className="label mt-3 text-stone">Native planting · Tarzana</figcaption>
            </figure>
            <div className="flex flex-col justify-end bg-moss p-6 text-sheet">
              <p className="display text-5xl">60%</p>
              <p className="mt-2 text-sm leading-relaxed text-sheet/80">Less water, on average, after we replace a lawn with native planting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work: editorial photo grid labelled by neighborhood */}
      <section className="bg-sheet py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel n="02">Selected work</SectionLabel>
              <h2 className="display mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]">Recent yards</h2>
            </div>
            <TextLink href="/work">All projects</TextLink>
          </div>

          <div className="mt-14 grid gap-x-5 gap-y-12 md:grid-cols-12">
            {[
              { p: first, cls: "md:col-span-8" },
              { p: second, cls: "md:col-span-4" },
              { p: third, cls: "md:col-span-4" },
              { p: fourth, cls: "md:col-span-8" },
            ].map(({ p, cls }) => (
              <Link key={p.slug} href={`/work#${p.slug}`} className={`zoom-group group block ${cls}`}>
                <div className="relative h-[340px] overflow-hidden bg-rule sm:h-[440px] lg:h-[540px]">
                  <Img photo={p.photo} sizes="(min-width: 768px) 60vw, 100vw" />
                  <span className="label absolute top-4 left-4 bg-sheet/90 px-2.5 py-1.5 text-ink backdrop-blur-sm">{p.place}</span>
                </div>
                <div className="mt-5 border-b border-rule pb-4">
                  <p className="label text-stone">
                    {p.scope.split(" · ")[0]} · {p.size} · {p.weeks}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.55rem] leading-tight tracking-[-0.015em] group-hover:text-moss">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive plan */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <SectionLabel n="03">What we do</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]">Everything outside, on one plan.</h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-stone lg:justify-self-end">
            This is the drawing for our Encino courtyard. Tap a number to see each part of the job and what it costs.
          </p>
        </div>
        <div className="mt-14">
          <PlanExplorer />
        </div>
      </section>

      {/* Process, alongside a photo */}
      <section className="bg-night text-sheet">
        <div className="mx-auto grid max-w-[1320px] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-full">
            <Img photo={PHOTOS.crew} sizes="(min-width: 1024px) 45vw, 100vw" className="opacity-90" />
          </div>
          <div className="px-5 py-20 sm:px-12 sm:py-28 lg:pl-16">
            <SectionLabel n="04" light>
              How it works
            </SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1]">From walkthrough to first bloom.</h2>
            <ol className="mt-14 border-t border-sheet/20">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-sheet/20 py-7">
                  <span className="label pt-1.5 text-pollen">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-[-0.015em]">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-sheet/70">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Service area as type, not chips */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <SectionLabel n="05">Where we work</SectionLabel>
            <p className="mt-6 max-w-xs leading-relaxed text-stone">
              Based in the Valley, working within about 25 minutes of Van Nuys. Not on the list? Ask anyway.
            </p>
          </div>
          <ul className="display flex flex-wrap gap-x-5 gap-y-1 text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.15]">
            {AREAS.map((a) => (
              <li key={a} className="whitespace-nowrap">
                <span className="transition-colors hover:text-clay">{a}</span>
                <span aria-hidden="true" className="ml-5 text-sage">
                  ·
                </span>
              </li>
            ))}
            <li>
              <Link href="/estimate#walkthrough" className="text-clay italic hover:text-ink">
                and nearby
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
