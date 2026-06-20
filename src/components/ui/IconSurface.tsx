import Link from "next/link";
import type { ReactNode } from "react";

type IconSurfaceProps = {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  external?: boolean;
  ariaLabel?: string;
  title?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaExpanded?: boolean;
};

const sizeClasses = {
  sm: "h-8 w-8 rounded-[10px]",
  md: "h-9 w-9 rounded-xl",
  lg: "h-10 w-10 rounded-xl",
};

const baseClasses =
  "inline-flex shrink-0 items-center justify-center border border-border bg-surface/50 text-text-muted transition-all duration-300 hover:border-border-strong hover:bg-surface-hover hover:text-text active:scale-[0.97]";

export function IconSurface({
  children,
  size = "md",
  className = "",
  href,
  external = false,
  ariaLabel,
  title,
  onClick,
  type = "button",
  ariaExpanded,
}: IconSurfaceProps) {
  const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={title}
        className={`${classes} no-underline`}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} prefetch aria-label={ariaLabel} title={title} className={`${classes} no-underline`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
      aria-expanded={ariaExpanded}
      className={classes}
    >
      {children}
    </button>
  );
}
