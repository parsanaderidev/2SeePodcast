type IconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
};

const defaults = { size: 20, strokeWidth: 1.5 };

export function PlayIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M9.5 7.2c-.4-.2-.9-.1-1.2.2-.3.3-.3.7-.3 1.1v7c0 .4 0 .8.3 1.1.3.3.8.4 1.2.2l7.5-3.5c.4-.2.7-.6.7-1.1s-.3-.9-.7-1.1l-7.5-3.5z" />
    </svg>
  );
}

export function PauseIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <rect x="6" y="5" width="4.5" height="14" rx="1.25" />
      <rect x="13.5" y="5" width="4.5" height="14" rx="1.25" />
    </svg>
  );
}

export function SearchIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  );
}

export function MenuIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  );
}

export function CloseIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="m7 7 10 10M17 7 7 17" />
    </svg>
  );
}

export function ArrowRightIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M5 12h12M13 6l6 6-6 6" />
    </svg>
  );
}

export function QuoteIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7.5 8.5c0-2.2 1.8-4 4-4 1.2 0 2.3.5 3.1 1.4M7.5 15.5V8.5M16.5 8.5c0-2.2 1.8-4 4-4 1.2 0 2.3.5 3.1 1.4M16.5 15.5V8.5" />
    </svg>
  );
}

export function HashIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M9 4 7.5 20M16.5 4 15 20M5 9h14M4 15h14" />
    </svg>
  );
}

export function UserIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c.6-3.5 3.2-6 6.5-6s5.9 2.5 6.5 6" />
    </svg>
  );
}

export function SparkIcon({
  size = defaults.size,
  className = "",
  strokeWidth = defaults.strokeWidth,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
