import type { Metadata } from "next";
import { CtaBand, PageIntro } from "@/components/ui";
import Plan from "@/components/Plan";
import { PROJECTS } from "@/lib/data";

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
      <PageIntro title="A small crew that plans before it digs.">
        <p>
          Fieldstone is a landscape design and build company in the San Fernando Valley. We take on a handful of
          projects at a time, so the person who draws your plan is on site while it&apos;s built.
        </p>
      </PageIntro>

      <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-24 sm:px-8 sm:pb-32 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-5 text-lg leading-relaxed text-stone">
          <p>
            We started Fieldstone because most yards in the Valley are designed by accident: a lawn that was there when
            you moved in, a few shrubs, and a sprinkler system watering the sidewalk.
          </p>
          <p>
            We think a yard should be designed like a room. Where do you want to sit in the evening? Where does the sun
            hit at four o&apos;clock? What can grow here without a huge water bill? Answer those first, and the rest
            follows.
          </p>
          <p className="text-ink">
            That&apos;s why every project, big or small, starts with a walkthrough and a drawing.
          </p>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-rule bg-sheet p-3 shadow-[0_40px_80px_-50px_rgba(23,38,28,0.45)] sm:p-4">
          <Plan plan={PROJECTS[3].plan} annotate={false} title="Site plan drawing of a pool garden" className="h-auto w-full rounded-[14px]" />
        </div>
      </section>

      <section className="border-y border-rule bg-sheet">
        <ul className="mx-auto grid max-w-[1240px] divide-y divide-rule px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {values.map(([t, b]) => (
            <li key={t} className="py-12 md:px-10 md:first:pl-0 md:last:pr-0">
              <h2 className="font-serif text-2xl tracking-[-0.015em]">{t}</h2>
              <p className="mt-3 leading-relaxed text-stone">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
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
                <dt className="font-medium">{k}</dt>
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
