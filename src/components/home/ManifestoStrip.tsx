import { FadeIn } from "../motion/FadeIn";

export function ManifestoStrip() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgb(255_193_7/0.06),transparent)]" />
      <div className="page-shell relative">
        <FadeIn>
          <blockquote className="mx-auto max-w-4xl text-center">
            <p className="label mb-6">Our belief</p>
            <p className="text-[clamp(1.375rem,3.5vw,2rem)] font-medium leading-[1.35] tracking-tight text-text text-balance">
              The world&apos;s best ideas shouldn&apos;t stay locked behind language, jargon, or geography.
              <span className="text-brand"> 2See</span> exists to make them{" "}
              <span className="text-highlight">conversation</span> — clear, deep, and worth your time.
            </p>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
