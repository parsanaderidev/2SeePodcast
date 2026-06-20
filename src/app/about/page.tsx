import Link from "next/link";
import { PlatformLinks } from "@/components/PlatformLinks";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/Icons";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/FadeIn";
import {
  aboutAudience,
  aboutMission,
  aboutProcess,
  aboutPullQuote,
  aboutStats,
  aboutStory,
  founders,
  pressQuotes,
  siteMeta,
  topics,
  valuePillars,
} from "@/lib/data";

export const metadata = {
  title: "About",
  description: "Meet Mehrzad Sajjadi and Saleh Dadkhahipour — the hosts of 2See, exploring the world through curiosity, humor, and deep thinking.",
};

const founderAccents = [
  { bg: "from-brand/20 to-brand/5", ring: "ring-brand/25", badge: "M" },
  { bg: "from-highlight/20 to-highlight/5", ring: "ring-highlight/25", badge: "S" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="rail-section hero-stage border-b border-rail">
        <div className="page-shell hero-pad">
          <FadeIn>
            <p className="label mb-4">About {siteMeta.name}</p>
            <h1 className="display mb-6 max-w-4xl !text-[clamp(2.25rem,5.5vw,3.75rem)]">
              Curiosity, humor,
              <br />
              and deep thinking.
            </h1>
            <p className="mb-10 max-w-2xl text-[1.125rem] leading-[1.75] text-text-secondary">
              {aboutMission}
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rail bg-rail sm:grid-cols-4">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-surface/40 px-5 py-5 backdrop-blur-sm sm:px-6 sm:py-6"
                >
                  <p className="font-mono text-2xl font-medium tracking-tight text-text sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-16">
            <FadeIn>
              <p className="label mb-4">Our story</p>
              <h2 className="heading mb-8 text-text">Why we built 2See</h2>
              <div className="space-y-6">
                {aboutStory.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-[1.0625rem] leading-[1.8] text-text-secondary">
                    {paragraph}
                  </p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <aside className="relative overflow-hidden rounded-2xl border border-rail bg-surface/30 p-7 sm:p-8">
                <span
                  className="pointer-events-none absolute -left-1 top-2 font-serif text-[4rem] leading-none text-brand/15 select-none"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <blockquote className="relative">
                  <p className="text-lg font-medium leading-relaxed tracking-tight text-text">
                    {aboutPullQuote}
                  </p>
                  <footer className="mt-6 flex items-center gap-3 border-t border-rail pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                      The 2See standard
                    </span>
                  </footer>
                </blockquote>
              </aside>

              <div className="mt-6 rounded-2xl border border-rail bg-surface/20 p-6">
                <p className="label mb-3">Built for</p>
                <p className="text-sm leading-relaxed text-text-secondary">{aboutAudience}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="label mb-4">What we believe</p>
              <h2 className="heading text-text">Three principles behind every episode</h2>
            </div>
          </FadeIn>

          <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-rail bg-rail md:grid-cols-3">
            {valuePillars.map((pillar, i) => (
              <StaggerItem key={pillar.title}>
                <div className="group h-full bg-surface/30 p-8 transition-colors duration-300 hover:bg-surface-hover md:p-9">
                  <span className="mb-6 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand/20 bg-brand/10 font-mono text-xs font-medium text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 text-lg font-semibold tracking-tight text-text">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{pillar.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Founders */}
      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="mb-12 max-w-xl">
              <p className="label mb-3">The hosts</p>
              <h2 className="heading mb-4 text-text">Two scholars. One shared love of learning.</h2>
              <p className="text-[1.0625rem] leading-relaxed text-text-secondary">
                Stanford and Harvard backgrounds — but 2See is about what you learn after the
                degree: how to think clearly, ask better questions, and ship ideas that matter.
              </p>
            </div>
          </FadeIn>

          <Stagger className="grid gap-6 lg:grid-cols-2">
            {founders.map((founder, i) => {
              const accent = founderAccents[i] ?? founderAccents[0];
              return (
                <StaggerItem key={founder.name}>
                  <article className="group h-full overflow-hidden rounded-2xl border border-rail bg-surface/30 transition-all duration-300 hover:border-border-strong hover:bg-surface/50">
                    <div className="border-b border-rail bg-surface/40 px-7 py-6 sm:px-8">
                      <div className="flex items-start gap-5">
                        <div
                          className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.bg} ring-1 ${accent.ring}`}
                        >
                          <span className="text-2xl font-semibold text-text">{founder.name[0]}</span>
                          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-bg text-[9px] font-bold text-brand ring-2 ring-surface">
                            {accent.badge}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xl font-semibold tracking-tight text-text">
                            {founder.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-text-muted">{founder.role}</p>
                          <p className="mt-2 text-sm font-medium text-brand">{founder.education}</p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                            {founder.focus}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-5 px-7 py-6 sm:px-8">
                      <p className="text-sm leading-relaxed text-text-secondary">{founder.bio}</p>
                      <p className="text-sm leading-relaxed text-text-secondary/90">
                        {founder.extendedBio}
                      </p>
                      <ul className="space-y-2.5 border-t border-rail pt-5">
                        {founder.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-text-secondary"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>

          <FadeIn delay={0.12}>
            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
              Stanford × Harvard · San Francisco & Boston
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="mb-12 max-w-xl">
              <p className="label mb-3">How we work</p>
              <h2 className="heading mb-4 text-text">From question to episode</h2>
              <p className="text-text-secondary">
                Every release follows the same discipline — research first, conversation second,
                clarity always.
              </p>
            </div>
          </FadeIn>

          <Stagger className="grid gap-4 md:grid-cols-2">
            {aboutProcess.map((step) => (
              <StaggerItem key={step.step}>
                <article className="group h-full rounded-2xl border border-rail bg-surface/20 p-6 transition-colors hover:border-border-strong hover:bg-surface/40 sm:p-7">
                  <span className="mb-4 inline-flex rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1 font-mono text-[11px] font-medium text-brand">
                    {step.step}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold tracking-tight text-text">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{step.description}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Topics + testimonials */}
      <section className="rail-section border-b border-rail bg-bg-elevated">
        <div className="page-shell section-pad-sm">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <FadeIn>
              <p className="label mb-4">What we cover</p>
              <h2 className="heading mb-6 text-text">Ideas across seven domains</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${topic.slug}`}
                    prefetch
                    className="group flex items-start gap-3 rounded-xl border border-rail bg-surface/20 px-4 py-4 no-underline transition-all hover:border-border-strong hover:bg-surface/40"
                  >
                    <span className="mt-0.5 font-mono text-[10px] text-brand">#</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-text transition-colors group-hover:text-brand">
                        {topic.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-text-muted line-clamp-2">
                        {topic.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <p className="label mb-4">From listeners</p>
              <h2 className="heading mb-6 text-text">What people say</h2>
              <div className="space-y-4">
                {pressQuotes.map((q) => (
                  <blockquote
                    key={q.quote}
                    className="rounded-2xl border border-rail bg-surface/30 p-6"
                  >
                    <p className="text-base leading-relaxed text-text">&ldquo;{q.quote}&rdquo;</p>
                    <cite className="mt-3 block text-xs not-italic text-text-muted">
                      — {q.source}
                    </cite>
                  </blockquote>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rail-section border-b border-rail">
        <div className="page-shell section-pad-sm">
          <FadeIn>
            <div className="relative overflow-hidden rounded-2xl border border-rail bg-surface/30 p-8 sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 80% at 100% 0%, rgb(255 193 7 / 0.12), transparent 55%)",
                }}
              />
              <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
                <div>
                  <p className="label mb-3">Start listening</p>
                  <h2 className="heading mb-3 text-text">Your next conversation is one tap away</h2>
                  <p className="mb-6 max-w-lg text-sm leading-relaxed text-text-secondary">
                    New episodes on Spotify, Apple Podcasts, YouTube, and RSS — plus highlights,
                    topics, and search across the full archive.
                  </p>
                  <PlatformLinks />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button href="/episodes" size="lg">
                    Browse episodes
                  </Button>
                  <Link
                    href="/highlights"
                    prefetch
                    className="group inline-flex items-center justify-center gap-2 rounded-xl border border-rail bg-bg/40 px-5 py-3 text-sm font-medium text-text no-underline transition-colors hover:border-border-strong hover:bg-surface-hover"
                  >
                    Read highlights
                    <ArrowRightIcon
                      size={14}
                      strokeWidth={1.65}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
