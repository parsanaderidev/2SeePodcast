import Link from "next/link";

type SectionHeaderProps = {
  label?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
};

export function SectionHeader({ label, title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-xl">
        {label && <p className="label mb-3">{label}</p>}
        <h2 className="heading text-text">{title}</h2>
        {description && <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="shrink-0 text-sm font-medium text-accent no-underline hover:text-brand">
          {action.label} →
        </Link>
      )}
    </div>
  );
}
