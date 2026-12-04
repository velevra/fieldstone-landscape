import Link from "next/link";
import { AREAS, BUSINESS, NAV } from "@/lib/data";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-night text-sheet">
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 border-b border-sheet/15 pb-16 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs leading-relaxed text-sheet/65">
              Landscape design, stonework and garden care across the {BUSINESS.area.replace(", CA", "")}.
            </p>
          </div>

          <div>
            <h2 className="label text-sheet/45">Pages</h2>
            <ul className="mt-5 space-y-2.5">
              {[{ href: "/", label: "Home" }, ...NAV, { href: "/estimate", label: "Free estimate" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sheet/85 hover:text-pollen">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="label text-sheet/45">Contact</h2>
            <ul className="mt-5 space-y-2.5 text-sheet/85">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-pollen">
                  {BUSINESS.phone}
                </a>
              </li>
              <li>{BUSINESS.hours.split(" · ")[0]}</li>
              <li>{BUSINESS.hours.split(" · ")[1]}</li>
            </ul>
          </div>

          <div>
            <h2 className="label text-sheet/45">Where we work</h2>
            <p className="mt-5 leading-relaxed text-sheet/85">{AREAS.join(" · ")}</p>
          </div>
        </div>

        <p aria-hidden="true" className="display mt-10 text-[clamp(4.5rem,17vw,15rem)] leading-[0.8] text-sheet/[0.07] select-none">
          Fieldstone
        </p>

        <div className="mt-8 flex flex-col gap-3 text-sm text-sheet/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {BUSINESS.full} · Photography from{" "}
            <a href="https://unsplash.com" className="underline underline-offset-4 hover:text-sheet">
              Unsplash
            </a>
          </p>
          <p>
            Concept website designed &amp; built by{" "}
            <a href="https://velevra.com" className="text-sheet/80 underline underline-offset-4 hover:text-sheet">
              Velevra
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
