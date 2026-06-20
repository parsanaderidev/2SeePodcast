type TagProps = {
  children: React.ReactNode;
  variant?: "default" | "brand" | "highlight";
};

export function Tag({ children, variant = "default" }: TagProps) {
  const styles = {
    default: "border-border bg-surface text-text-muted",
    brand: "border-brand/20 bg-brand-soft text-brand",
    highlight: "border-highlight/20 bg-highlight-soft text-highlight",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
