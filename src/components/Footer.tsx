import Link from "next/link";
import { AREAS, BUSINESS, NAV } from "@/lib/data";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1240px] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs leading-relaxed text-paper/65">
              Landscape design, stonework and garden care across the {BUSINESS.area.replace(", CA", "")}.
            </p>
            <Link
              href="/estimate"
              className="mt-7 inline-flex h-11 items-center rounded-full bg-paper px-5 text-[15px] font-medium text-ink transition-colors hover:bg-sage"
            >
              Get a free estimate
            </Link>
          </div>

          <div>
            <h2 className="text-sm text-paper/50">Pages</h2>
            <ul className="mt-4 space-y-2.5">
              {[{ href: "/", label: "Home" }, ...NAV, { href: "/estimate", label: "Free estimate" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-paper/85 hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm text-paper/50">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-paper/85">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-paper">
                  {BUSINESS.phone}
                </a>
              </li>
              <li>{BUSINESS.hours.split(" · ")[0]}</li>
              <li>{BUSINESS.hours.split(" · ")[1]}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm text-paper/50">Where we work</h2>
            <p className="mt-4 leading-relaxed text-paper/85">{AREAS.join(", ")}.</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BUSINESS.full}</p>
          <p>
            Concept website designed &amp; built by{" "}
            <a href="https://velevra.com" className="text-paper/80 underline underline-offset-4 hover:text-paper">
              Velevra
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
