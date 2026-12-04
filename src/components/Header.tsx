"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS, NAV } from "@/lib/data";

/* Three stacked fieldstones */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-sheet" : "text-ink"} ${className}`}>
      <svg viewBox="0 0 30 30" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M5 24.5c0-2.6 3.2-4 9.6-4s10.4 1.3 10.4 3.8c0 2-3.6 2.7-10 2.7S5 26.4 5 24.5Z" />
        <path d="M8.2 17.4c-.2-2.3 2.4-3.6 6.6-3.6 4.6 0 7.4 1.2 7.3 3.4-.1 1.8-2.8 2.6-7.1 2.6-4.1 0-6.7-.8-6.8-2.4Z" />
        <path d="M11.4 10.6c0-2 1.4-3.6 3.7-3.6 2.4 0 4 1.5 3.9 3.4-.1 1.6-1.7 2.3-3.9 2.3-2.2 0-3.7-.6-3.7-2.1Z" fill="currentColor" />
      </svg>
      <span className="font-serif text-[23px] font-[420] tracking-[-0.02em]">Fieldstone</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        overHero ? "border-b border-sheet/20 bg-transparent text-sheet [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]" : "border-b border-rule bg-paper/95 text-ink backdrop-blur-md"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Fieldstone home" onClick={() => setOpen(false)}>
          <Logo light={overHero} />
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`label border-b py-1 transition-colors ${
                  pathname === n.href ? "border-current" : `border-transparent hover:border-current ${overHero ? "" : "opacity-80 hover:opacity-100"}`
                }`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 md:flex">
          <a href={BUSINESS.phoneHref} className={`label hidden lg:inline ${overHero ? "" : "opacity-80 hover:opacity-100"}`}>
            {BUSINESS.phone}
          </a>
          <Link
            href="/estimate"
            className={`label px-5 py-3.5 transition-colors ${
              overHero ? "bg-sheet text-ink hover:bg-pollen" : "bg-ink text-sheet hover:bg-clay"
            }`}
          >
            Free estimate
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-paper px-5 pt-4 pb-8 text-ink md:hidden">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} className="border-b border-rule">
                <Link href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                  <span className="label text-clay">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-4xl">{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/estimate"
            onClick={() => setOpen(false)}
            className="label mt-8 flex h-12 items-center justify-center bg-ink text-sheet"
          >
            Get a free estimate
          </Link>
          <a href={BUSINESS.phoneHref} className="label mt-4 block text-center text-stone">
            Or call {BUSINESS.phone}
          </a>
        </div>
      )}
    </header>
  );
}
