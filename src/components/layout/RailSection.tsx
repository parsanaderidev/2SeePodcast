import type { ReactNode } from "react";

type RailSectionProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "hero" | "elevated" | "surface";
  pad?: boolean;
};

const variants = {
  default: "",
  hero: "hero-stage",
  elevated: "bg-bg-elevated",
  surface: "bg-surface/30",
};

export function RailSection({
  children,
  className = "",
  variant = "default",
  pad = true,
}: RailSectionProps) {
  return (
    <section
      className={`rail-section border-b border-rail ${variants[variant]} ${className}`}
    >
      <div className={pad ? "page-shell section-pad-sm" : ""}>{children}</div>
    </section>
  );
}
