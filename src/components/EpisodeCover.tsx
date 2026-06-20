import type { CoverPattern } from "@/lib/types";

type EpisodeCoverProps = {
  pattern: CoverPattern;
  accent: string;
  number: number;
  className?: string;
  children?: React.ReactNode;
};

export function EpisodeCover({
  pattern,
  accent,
  number,
  className = "",
  children,
}: EpisodeCoverProps) {
  return (
    <div className={`relative overflow-hidden bg-[#0a0a0f] ${className}`}>
      <PatternSvg pattern={pattern} accent={accent} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-transparent to-transparent opacity-80" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[3.5rem] font-bold leading-none text-white/[0.06] select-none sm:text-[5rem]">
        {String(number).padStart(2, "0")}
      </span>
      {children && <div className="relative z-10 h-full">{children}</div>}
    </div>
  );
}

function PatternSvg({ pattern, accent }: { pattern: CoverPattern; accent: string }) {
  const common = { className: "absolute inset-0 h-full w-full", "aria-hidden": true as const };

  switch (pattern) {
    case "orbit":
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="og" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#og)" />
          {[60, 100, 140, 180].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} fill="none" stroke={accent} strokeOpacity="0.15" strokeWidth="0.5" />
          ))}
          <circle cx="200" cy="80" r="6" fill={accent} opacity="0.8" />
          <circle cx="320" cy="200" r="4" fill={accent} opacity="0.5" />
        </svg>
      );
    case "waves":
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#wg)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${200 + i * 30} Q100 ${160 + i * 30} 200 ${200 + i * 30} T400 ${200 + i * 30}`}
              fill="none"
              stroke={accent}
              strokeOpacity={0.12 - i * 0.02}
              strokeWidth="1"
            />
          ))}
        </svg>
      );
    case "mesh":
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="mg" cx="70%" cy="30%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0a0a0f" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#mg)" />
          {Array.from({ length: 8 }, (_, i) =>
            Array.from({ length: 8 }, (_, j) => (
              <circle key={`${i}-${j}`} cx={i * 55 + 20} cy={j * 55 + 20} r="1.5" fill={accent} opacity="0.2" />
            )),
          )}
        </svg>
      );
    case "pulse":
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="pg" cx="50%" cy="60%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#pg)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={80 + i * 40} y={120 + (i % 2) * 60} width="20" height={80 + i * 15} rx="4" fill={accent} opacity={0.08 + i * 0.03} />
          ))}
        </svg>
      );
    case "flow":
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fg" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#fg)" />
          <path d="M0 300 C100 200 200 350 300 250 S400 150 400 200 L400 400 L0 400 Z" fill={accent} opacity="0.08" />
          <path d="M0 350 C150 280 250 380 400 300 L400 400 L0 400 Z" fill={accent} opacity="0.05" />
        </svg>
      );
    case "grid":
    default:
      return (
        <svg {...common} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="gg" cx="30%" cy="70%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0a0a0f" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#gg)" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke={accent} strokeOpacity="0.06" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="400" stroke={accent} strokeOpacity="0.06" />
          ))}
        </svg>
      );
  }
}
