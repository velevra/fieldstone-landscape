import Link from "next/link";
import Plan from "./Plan";
import { BUSINESS, PHOTOS, photoUrl, type Photo, type Project } from "@/lib/data";

/* Responsive stock photo from Unsplash's CDN */
export function Img({
  photo,
  sizes = "100vw",
  ratio,
  className = "",
  priority = false,
}: {
  photo: Photo;
  sizes?: string;
  /** width / height, used to crop on the CDN */
  ratio?: number;
  className?: string;
  priority?: boolean;
}) {
  const widths = [480, 800, 1200, 1600, 2200];
  const h = (w: number) => (ratio ? Math.round(w / ratio) : undefined);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(photo, 1200, h(1200))}
      srcSet={widths.map((w) => `${photoUrl(photo, w, h(w))} ${w}w`).join(", ")}
      sizes={sizes}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "clay";
  className?: string;
}) {
  const styles = {
    primary: "bg-ink text-sheet hover:bg-moss",
    secondary: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-sheet",
    light: "bg-sheet text-ink hover:bg-pollen",
    clay: "bg-clay text-sheet hover:bg-ink",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex h-12 items-center justify-between gap-6 px-5 text-[15px] font-medium transition-colors ${styles} ${className}`}
    >
      {children}
      <span className="transition-transform group-hover:translate-x-1">
        <Arrow />
      </span>
    </Link>
  );
}

/* Underlined text link with an arrow */
export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 border-b pb-1 text-[15px] font-medium transition-colors ${
        light ? "border-sheet/40 text-sheet hover:border-sheet" : "border-ink/30 text-ink hover:border-ink"
      }`}
    >
      {children}
      <span className="transition-transform group-hover:translate-x-1">
        <Arrow />
      </span>
    </Link>
  );
}

/* Numbered section label, e.g. "01 — Work" */
export function SectionLabel({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`label flex items-center gap-3 ${light ? "text-sheet/70" : "text-stone"}`}>
      <span className={light ? "text-pollen" : "text-clay"}>{n}</span>
      <span aria-hidden="true" className={`h-px w-8 ${light ? "bg-sheet/30" : "bg-ink/25"}`} />
      {children}
    </p>
  );
}

export function PageIntro({
  title,
  label,
  photo,
  children,
}: {
  title: string;
  label: string;
  photo?: Photo;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-rule">
      <div className="mx-auto max-w-[1320px] px-5 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-20">
        <SectionLabel n="—">{label}</SectionLabel>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.95]">{title}</h1>
          <div className="max-w-md text-lg leading-relaxed text-stone lg:pb-2">{children}</div>
        </div>
      </div>
      {photo && (
        <div className="relative h-[42vh] min-h-[280px] overflow-hidden sm:h-[56vh]">
          <Img photo={photo} priority />
        </div>
      )}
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
    <figure className={`border border-ink/15 bg-sheet ${className}`}>
      <div className="p-3 sm:p-4">
        <Plan plan={project.plan} animate={animate} title={`Site plan for ${project.title}`} className="h-auto w-full" />
      </div>
      <figcaption className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-t border-ink/15 px-5 py-4 text-[13px] sm:grid-cols-[1.3fr_1fr_auto]">
        <div className="col-start-1 row-start-1">
          <p className="label text-ink">{project.place} residence</p>
          <p className="mt-1 text-stone">Planting &amp; paving plan</p>
        </div>
        <ul className="col-span-2 row-start-2 space-y-0.5 text-stone sm:col-span-1 sm:col-start-2 sm:row-start-1">
          {Object.entries(legend).map(([k, v]) => (
            <li key={k}>
              <span className="mr-2 font-mono text-ink">{k}</span>
              {v}
            </li>
          ))}
        </ul>
        <p className="label col-start-2 row-start-1 self-start text-right text-ink sm:col-start-3">{sheet}</p>
      </figcaption>
    </figure>
  );
}

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-sheet">
      <div className="absolute inset-0 -z-10 opacity-45">
        <Img photo={PHOTOS.poppies} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <SectionLabel n="→" light>
            Free estimate
          </SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.98]">
            What would your <em className="text-pollen">yard</em> cost?
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-sheet/75">
            Use our estimator for a ballpark price in under a minute, then book a free walkthrough for an exact quote.
          </p>
        </div>
        <div className="flex flex-col gap-5 lg:items-end">
          <ButtonLink href="/estimate" variant="light" className="w-full sm:w-72">
            Get an instant estimate
          </ButtonLink>
          <a href={BUSINESS.phoneHref} className="label text-sheet/80 hover:text-sheet">
            Or call {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
