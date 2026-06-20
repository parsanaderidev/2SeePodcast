import Link from "next/link";
import type { Founder } from "@/lib/types";
import { FadeIn, Stagger, StaggerItem } from "../motion/FadeIn";

type FoundersStripProps = {
  founders: Founder[];
  mission: string;
};

const accents = [
  { bg: "from-brand/20 to-brand/5", ring: "ring-brand/25", school: "S" },
  { bg: "from-highlight/20 to-highlight/5", ring: "ring-highlight/25", school: "H" },
];

export function FoundersStrip({ founders, mission }: FoundersStripProps) {
  return (
    <div>
      <FadeIn>
        <div className="mb-14 max-w-xl">
          <p className="label mb-3">The Hosts</p>
          <h2 className="heading mb-5 text-text">
            Two scholars. One shared love of learning.
          </h2>
          <p className="text-[1.0625rem] leading-relaxed text-text-secondary">{mission}</p>
        </div>
      </FadeIn>

      <Stagger className="grid gap-5 lg:grid-cols-2">
        {founders.map((f, i) => {
          const style = accents[i] ?? accents[0];
          return (
            <StaggerItem key={f.name}>
              <article className="group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-border-strong hover:bg-surface-hover">
                <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-8">
                  <div
                    className={`relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${style.bg} ring-1 ${style.ring} transition-transform duration-300 group-hover:scale-[1.03]`}
                  >
                    <span className="text-2xl font-semibold text-text">{f.name[0]}</span>
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-bg text-[9px] font-bold text-brand ring-2 ring-surface">
                      {style.school}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl font-semibold tracking-tight text-text">{f.name}</h3>
                      <span className="text-xs text-text-muted">{f.role}</span>
                    </div>
                    <p className="mb-1 text-sm font-medium text-brand">{f.education}</p>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                      {f.focus}
                    </p>
                    <p className="text-sm leading-relaxed text-text-secondary">{f.bio}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>

      <FadeIn delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary no-underline transition-colors hover:text-text"
          >
            Read our story
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            Stanford × Harvard
          </span>
        </div>
      </FadeIn>
    </div>
  );
}
