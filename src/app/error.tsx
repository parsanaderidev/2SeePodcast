"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message =
    error instanceof Error && error.message
      ? error.message
      : "The page hit an unexpected error. Try refreshing.";

  return (
    <section className="rail-section border-b border-rail">
      <div className="page-shell flex min-h-[50vh] flex-col justify-center py-20">
        <p className="label mb-3">Error</p>
        <h1 className="heading mb-4 text-text">Something went wrong</h1>
        <p className="mb-8 max-w-md text-text-secondary">{message}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-rail bg-surface/40 px-4 py-2.5 text-sm font-medium text-text no-underline transition-colors hover:bg-surface-hover"
          >
            Home
          </Link>
          <Link
            href="/episodes"
            className="rounded-xl border border-rail bg-surface/40 px-4 py-2.5 text-sm font-medium text-text no-underline transition-colors hover:bg-surface-hover"
          >
            Episodes
          </Link>
        </div>
      </div>
    </section>
  );
}
