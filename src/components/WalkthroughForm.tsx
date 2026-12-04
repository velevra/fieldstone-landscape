"use client";

import { useState } from "react";

const field =
  "w-full border border-ink/20 bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-stone/60 outline-none transition-colors focus:border-clay";

/* Demo only: shows the confirmation without sending anything */
export default function WalkthroughForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="border border-ink/15 bg-sheet p-10 text-center">
        <p className="display text-4xl">Thanks, we&apos;ll be in touch.</p>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-stone">
          This is a concept site, so nothing was sent. On a real site, the owner would get your request instantly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-5 border border-ink/15 bg-sheet p-6 sm:grid-cols-2 sm:p-10"
    >
      <label className="block">
        <span className="label mb-2 block text-ink">Name</span>
        <input required autoComplete="name" className={field} placeholder="Jordan Lee" />
      </label>
      <label className="block">
        <span className="label mb-2 block text-ink">Phone</span>
        <input required type="tel" autoComplete="tel" className={field} placeholder="(555) 123-4567" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label mb-2 block text-ink">Email</span>
        <input required type="email" autoComplete="email" className={field} placeholder="you@email.com" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label mb-2 block text-ink">Address</span>
        <input required autoComplete="street-address" className={field} placeholder="Street, city" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label mb-2 block text-ink">
          What are you hoping for? <span className="text-stone">· Optional</span>
        </span>
        <textarea rows={4} className={`${field} resize-y`} placeholder="Less lawn, a place to sit in the evening, something that looks good year-round…" />
      </label>
      <div className="flex flex-col-reverse gap-4 border-t border-rule pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone">We&apos;ll call within one business day to pick a time.</p>
        <button
          type="submit"
          className="label h-12 bg-ink px-7 text-sheet transition-colors hover:bg-clay"
        >
          Request walkthrough
        </button>
      </div>
    </form>
  );
}
