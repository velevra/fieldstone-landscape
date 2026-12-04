"use client";

import Link from "next/link";
import { useState } from "react";
import Plan from "./Plan";
import { PROJECTS, SERVICES } from "@/lib/data";

/* Spots on the Encino plan (600 × 420 drawing) and the service each one explains */
const SPOTS: { slug: string; x: number; y: number; what: string }[] = [
  { slug: "design", x: 150, y: 100, what: "The whole yard, drawn first" },
  { slug: "hardscape", x: 170, y: 235, what: "Flagstone terrace for ten" },
  { slug: "planting", x: 430, y: 110, what: "Layered low-water beds" },
  { slug: "lawn", x: 390, y: 345, what: "A smaller, easier lawn" },
  { slug: "irrigation", x: 105, y: 362, what: "Drip lines under the mulch" },
  { slug: "care", x: 535, y: 370, what: "Kept the way we built it" },
];

export default function PlanExplorer() {
  const [active, setActive] = useState("hardscape");
  const [touched, setTouched] = useState(false);
  const spot = SPOTS.find((s) => s.slug === active)!;
  const service = SERVICES.find((s) => s.slug === active)!;
  const pick = (slug: string) => {
    setActive(slug);
    setTouched(true);
  };

  return (
    <div className="grid border border-ink/15 bg-sheet lg:grid-cols-[1.55fr_1fr]">
      <div className="relative border-b border-ink/15 p-3 sm:p-5 lg:border-r lg:border-b-0">
        <div className="relative">
          <Plan plan={PROJECTS[0].plan} annotate={false} title="Site plan of a backyard in Encino" className="h-auto w-full" />
          {SPOTS.map((s, i) => {
            const on = s.slug === active;
            const name = SERVICES.find((x) => x.slug === s.slug)!.name;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => pick(s.slug)}
                onMouseEnter={() => pick(s.slug)}
                aria-pressed={on}
                aria-label={`${name}: ${s.what}`}
                style={{ left: `${(s.x / 600) * 100}%`, top: `${(s.y / 420) * 100}%` }}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[12px] transition-all duration-300 sm:h-9 sm:w-9 ${
                  on ? "scale-110 bg-clay text-sheet" : "bg-ink text-sheet hover:bg-clay"
                } ${!touched && !on ? "hotspot-pulse" : ""}`}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-10 p-6 sm:p-10" aria-live="polite">
        <div key={active}>
          <p className="label text-clay">
            {String(SPOTS.indexOf(spot) + 1).padStart(2, "0")} · {spot.what}
          </p>
          <h3 className="display mt-4 text-[2.6rem] leading-none">{service.name}</h3>
          <p className="mt-5 text-lg leading-relaxed text-stone">{service.body}</p>
          <p className="label mt-6 text-ink">{service.from}</p>
        </div>

        <div>
          <ul className="grid grid-cols-3 gap-px border border-ink/15 bg-ink/15" aria-label="Services on this plan">
            {SPOTS.map((s, i) => {
              const name = SERVICES.find((x) => x.slug === s.slug)!.name.split(" ")[0];
              return (
                <li key={s.slug}>
                  <button
                    type="button"
                    onClick={() => pick(s.slug)}
                    aria-pressed={s.slug === active}
                    className={`label flex w-full items-center gap-2 px-3 py-3 text-left transition-colors ${
                      s.slug === active ? "bg-ink text-sheet" : "bg-sheet text-ink hover:bg-paper"
                    }`}
                  >
                    <span className={s.slug === active ? "text-pollen" : "text-clay"}>{String(i + 1).padStart(2, "0")}</span>
                    {name.replace(/&$/, "")}
                  </button>
                </li>
              );
            })}
          </ul>
          <Link href={`/services#${active}`} className="label mt-6 inline-flex items-center gap-2 border-b border-ink/30 pb-1 hover:border-ink">
            More on {service.name.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  );
}
