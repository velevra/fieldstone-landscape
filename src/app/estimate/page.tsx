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
      <PageIntro title="See a price in under a minute.">
        <p>Slide to your yard size and pick what you need. When you&apos;re ready, book a free walkthrough for an exact, fixed quote.</p>
      </PageIntro>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8 sm:pb-32">
        <Estimator />
      </section>

      <section id="walkthrough" className="scroll-mt-24 border-t border-rule">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.025em]">
              Book a free walkthrough
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-stone">
              About 30 minutes at your place. We measure, listen, and send a drawing and fixed price within a week.
            </p>
            <dl className="mt-10 space-y-4 text-[15px]">
              <div>
                <dt className="text-sm text-stone">Prefer to call?</dt>
                <dd className="mt-1">
                  <a href={BUSINESS.phoneHref} className="font-serif text-2xl hover:text-moss">
                    {BUSINESS.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-stone">Hours</dt>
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
