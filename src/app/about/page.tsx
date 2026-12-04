import type { Metadata } from "next";
import { CtaBand, PageIntro, SectionLabel } from "@/components/ui";
import Plan from "@/components/Plan";
import { PHOTOS, PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "A small landscape design and build company in the San Fernando Valley.",
};

const values = [
  ["Plan first", "Nothing gets dug until you've seen a drawing and agreed a price. It's slower on day one and much faster after that."],
  ["Plant for here", "The Valley is hot, dry and clay-heavy. We plant what thrives in it, so your garden doesn't fight the climate."],
  ["Leave it better", "Clean edges, a swept site every evening, and a walkthrough at the end so you know how to care for it."],
];

export default function About() {
  return (
    <>
      <PageIntro title="A small crew that plans before it digs." label="About" photo={PHOTOS.grasses}>
        <p>
          Fieldstone is a landscape design and build company in the San Fernando Valley. We take on a handful of
          projects at a time, so the person who draws your plan is on site while it&apos;s built.
        </p>
      </PageIntro>

      <section className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-5 text-lg leading-relaxed text-stone">
          <SectionLabel n="01">Why we exist</SectionLabel>
          <p>
            We started Fieldstone because most yards in the Valley are designed by accident: a lawn that was there when
            you moved in, a few shrubs, and a sprinkler system watering the sidewalk.
          </p>
          <p>
            We think a yard should be designed like a room. Where do you want to sit in the evening? Where does the sun
            hit at four o&apos;clock? What can grow here without a huge water bill? Answer those first, and the rest
            follows.
          </p>
          <p className="display text-[1.9rem] leading-snug text-ink">
            That&apos;s why every project, big or small, starts with a walkthrough and a drawing.
          </p>
        </div>
        <div className="border border-ink/15 bg-sheet p-3 sm:p-4">
          <Plan plan={PROJECTS[3].plan} annotate={false} title="Site plan drawing of a pool garden" className="h-auto w-full" />
        </div>
      </section>

      <section className="border-y border-rule bg-sheet">
        <ul className="mx-auto grid max-w-[1320px] divide-y divide-rule px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {values.map(([t, b], i) => (
            <li key={t} className="py-12 md:px-10 md:first:pl-0 md:last:pr-0">
              <span className="label text-clay">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-6 font-serif text-[1.7rem] tracking-[-0.015em]">{t}</h2>
              <p className="mt-3 leading-relaxed text-stone">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1]">
            What working with us is like
          </h2>
          <dl className="divide-y divide-rule border-y border-rule">
            {[
              ["Who you talk to", "The same designer from the first walkthrough to the final cleanup. No call centers."],
              ["How you hear from us", "A text at the end of each build day with a photo of what got done."],
              ["How you pay", "A deposit to schedule, a payment at the halfway point, and the rest when you're happy."],
              ["After it's built", "Plants are guaranteed for the first year, and garden care plans are there if you want them."],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-2 py-6 sm:grid-cols-[0.8fr_1.4fr] sm:gap-8">
                <dt className="label pt-1 text-ink">{k}</dt>
                <dd className="leading-relaxed text-stone">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
