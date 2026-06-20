import type { ReactNode } from "react";

export function SiteRails({ children }: { children: ReactNode }) {
  return (
    <div className="site-rails relative w-full">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-brand/20 via-transparent to-brand/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-highlight/15 via-transparent to-accent/10"
        aria-hidden
      />
      {children}
    </div>
  );
}
