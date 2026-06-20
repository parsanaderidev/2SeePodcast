import { valuePillars } from "@/lib/data/site";
import { FadeIn, Stagger, StaggerItem } from "../motion/FadeIn";

export function ValueSection() {
  return (
    <section className="rail-section border-b border-rail">
      <div className="page-shell section-pad-sm">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="label mb-4">Why 2See</p>
            <h2 className="heading mb-5 text-text">
              A podcast for people who think in systems — not headlines.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-text-secondary">
              We sit down with builders, economists, and researchers to translate the ideas
              shaping tomorrow into conversations you can actually follow.
            </p>
          </div>
        </FadeIn>

        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {valuePillars.map((pillar, i) => (
            <StaggerItem key={pillar.title}>
              <div className="group h-full bg-surface p-8 transition-colors duration-300 hover:bg-surface-hover md:p-9">
                <span className="mb-6 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 font-mono text-xs font-medium text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-3 text-lg font-semibold tracking-tight text-text">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
