import type { Metadata } from "next";
import Estimator from "@/components/Estimator";
import WalkthroughForm from "@/components/WalkthroughForm";
import { PageIntro } from "@/components/ui";
import { BUSINESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Free estimate",
  description: "Get a ballpark price for your yard in under a minute, then book a free walkthrough.",
};

export default function Estimate() {
  return (
    <>
      <PageIntro title="See a price in under a minute." label="Free estimate">
        <p>Slide to your yard size and pick what you need. When you&apos;re ready, book a free walkthrough for an exact, fixed quote.</p>
      </PageIntro>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        <Estimator />
      </section>

      <section id="walkthrough" className="scroll-mt-24 border-t border-rule">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1]">
              Book a free walkthrough
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-stone">
              About 30 minutes at your place. We measure, listen, and send a drawing and fixed price within a week.
            </p>
            <dl className="mt-10 space-y-4 text-[15px]">
              <div>
                <dt className="label text-stone">Prefer to call?</dt>
                <dd className="mt-1">
                  <a href={BUSINESS.phoneHref} className="display text-3xl hover:text-clay">
                    {BUSINESS.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-stone">Hours</dt>
                <dd className="mt-1">{BUSINESS.hours}</dd>
              </div>
            </dl>
          </div>
          <WalkthroughForm />
        </div>
      </section>
    </>
  );
}
