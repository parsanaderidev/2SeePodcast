"use client";

import { useState } from "react";
import { FadeIn } from "../motion/FadeIn";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <FadeIn>
      <div className="relative overflow-hidden rounded-[1.5rem] border border-border bg-surface p-10 text-center md:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_193_7/0.08),transparent_70%)]" />
        <p className="label mb-4">Stay in the loop</p>
        <h2 className="heading mb-3 text-text">New episodes. No noise.</h2>
        <p className="mx-auto mb-8 max-w-sm text-sm text-text-secondary">
          One email when we drop. Ideas worth your time.
        </p>
        {done ? (
          <p className="text-sm text-brand">You&apos;re in. Talk soon.</p>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}
            className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              className="flex-1 rounded-xl border border-border bg-bg px-4 py-3.5 text-sm text-text placeholder:text-text-muted focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/15"
            />
            <button
              type="submit"
              className="rounded-xl bg-brand px-6 py-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </FadeIn>
  );
}
