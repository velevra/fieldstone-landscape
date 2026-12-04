import Link from "next/link";
import Plan from "./Plan";
import type { Project } from "@/lib/data";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-ink text-paper hover:bg-moss",
    secondary: "border border-ink/25 text-ink hover:border-ink",
    light: "bg-paper text-ink hover:bg-sage",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
      <h1 className="max-w-4xl font-serif text-[clamp(2.6rem,6vw,5rem)] leading-[1.02] font-normal tracking-[-0.03em]">
        {title}
      </h1>
      <div className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">{children}</div>
    </section>
  );
}

/* A project drawing presented like a sheet from a drawing set, with a title block */
export function Sheet({
  project,
  animate = false,
  sheet,
  className = "",
}: {
  project: Project;
  animate?: boolean;
  sheet: string;
  className?: string;
}) {
  const legend: Record<string, string> = {};
  project.features.slice(0, 3).forEach((f, i) => (legend["ABC"[i]] = f));
  return (
    <figure className={`overflow-hidden rounded-[22px] border border-rule bg-sheet shadow-[0_40px_80px_-50px_rgba(23,38,28,0.45)] ${className}`}>
      <div className="p-3 sm:p-4">
        <Plan plan={project.plan} animate={animate} title={`Site plan for ${project.title}`} className="h-auto w-full rounded-[14px]" />
      </div>
      <figcaption className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-t border-rule px-5 py-4 text-[13px] sm:grid-cols-[1.3fr_1fr_auto]">
        <div className="col-start-1 row-start-1">
          <p className="font-medium text-ink">{project.place} residence</p>
          <p className="text-stone">Planting &amp; paving plan</p>
        </div>
        <ul className="col-span-2 row-start-2 space-y-0.5 text-stone sm:col-span-1 sm:col-start-2 sm:row-start-1">
          {Object.entries(legend).map(([k, v]) => (
            <li key={k}>
              <span className="mr-2 font-medium text-ink">{k}</span>
              {v}
            </li>
          ))}
        </ul>
        <p className="col-start-2 row-start-1 self-start text-right font-medium text-ink sm:col-start-3">{sheet}</p>
      </figcaption>
    </figure>
  );
}

export function CtaBand() {
  return (
    <section className="bg-moss text-paper">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.04] tracking-[-0.025em]">
            What would your yard cost?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-paper/75">
            Use our estimator for a ballpark price in under a minute, then book a free walkthrough for an exact quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <ButtonLink href="/estimate" variant="light">
            Get an instant estimate
          </ButtonLink>
          <a
            href="tel:+15550197731"
            className="inline-flex h-12 items-center justify-center rounded-full border border-paper/30 px-6 text-[15px] font-medium text-paper transition-colors hover:border-paper"
          >
            Call (555) 019-7731
          </a>
        </div>
      </div>
    </section>
  );
}
