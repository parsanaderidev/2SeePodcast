import Link from "next/link";
import { platforms } from "@/lib/data/site";
import { PlatformIcon } from "./PlatformIcon";

type PlatformLinksProps = {
  compact?: boolean;
  variant?: "default" | "hero" | "icons";
};

const platformStyles: Record<string, string> = {
  spotify:
    "hover:border-[#1DB954]/35 hover:bg-[#1DB954]/10 hover:text-[#1DB954] hover:shadow-[0_0_20px_-6px_rgb(29_185_84/0.45)]",
  apple:
    "hover:border-white/20 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_0_20px_-6px_rgb(255_255_255/0.15)]",
  youtube:
    "hover:border-[#FF0033]/35 hover:bg-[#FF0033]/10 hover:text-[#FF0033] hover:shadow-[0_0_20px_-6px_rgb(255_0_51/0.4)]",
  rss: "hover:border-brand/35 hover:bg-brand/10 hover:text-brand hover:shadow-[0_0_20px_-6px_rgb(255_193_7/0.4)]",
};

function PlatformLink({
  name,
  href,
  icon,
  showLabel,
  size,
}: {
  name: string;
  href: string;
  icon: string;
  showLabel: boolean;
  size: "sm" | "md";
}) {
  const isInternal = href.startsWith("/");
  const hover = platformStyles[icon] ?? platformStyles.rss;
  const iconSize = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const classes = `group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-surface/30 text-text-muted no-underline transition-all duration-300 hover:border-border-strong hover:bg-surface/60 active:scale-[0.98] ${hover} ${
    showLabel ? "px-3 py-2" : "h-10 w-10 justify-center p-0"
  }`;

  const content = (
    <>
      <span
        className={`flex shrink-0 items-center justify-center rounded-lg bg-bg/50 transition-colors duration-300 group-hover:bg-transparent ${
          showLabel ? "h-8 w-8" : "h-full w-full rounded-xl"
        }`}
      >
        <PlatformIcon icon={icon} className={iconSize} />
      </span>
      {showLabel && (
        <span className="text-xs font-medium tracking-tight text-text-secondary transition-colors group-hover:text-inherit">
          {name}
        </span>
      )}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} prefetch aria-label={name} title={name} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={name}
      className={classes}
    >
      {content}
    </a>
  );
}

export function PlatformLinks({ compact = false, variant = "default" }: PlatformLinksProps) {
  const iconOnly = variant === "hero" || variant === "icons" || compact;
  const size = compact ? "sm" : "md";

  return (
    <div className={`flex flex-wrap items-center ${iconOnly ? "gap-2" : "gap-2.5"}`}>
      {!iconOnly && (
        <span className="mr-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
          Listen on
        </span>
      )}
      {platforms.map((p) => (
        <PlatformLink
          key={p.name}
          name={p.name}
          href={p.href}
          icon={p.icon}
          showLabel={!iconOnly}
          size={size}
        />
      ))}
    </div>
  );
}
