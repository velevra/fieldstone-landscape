"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/data";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-paper" : "text-ink"}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" />
        <path d="M7 21 C 11 14, 15 14, 18 18 S 24 17, 25 11" fill="none" stroke={light ? "#17261c" : "#f2f3ee"} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="22.5" cy="9.5" r="2.4" fill="#d4a72c" />
      </svg>
      <span className="font-serif text-[22px] font-medium tracking-[-0.02em]">Fieldstone</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-paper/90 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Fieldstone home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? "page" : undefined}
              className={`text-[15px] transition-colors ${pathname === n.href ? "text-ink" : "text-stone hover:text-ink"}`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/estimate"
            className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-paper transition-colors hover:bg-moss"
          >
            Free estimate
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-paper px-5 pt-4 pb-8 md:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-3xl tracking-[-0.02em]"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/estimate"
            onClick={() => setOpen(false)}
            className="mt-6 flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-medium text-paper"
          >
            Get a free estimate
          </Link>
        </div>
      )}
    </header>
  );
}
