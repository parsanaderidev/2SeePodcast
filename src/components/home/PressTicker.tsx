import { pressQuotes } from "@/lib/data";

const topics = ["AI", "Startups", "Economics", "Science", "Future", "Psychology"];

export function PressTicker() {
  const items = [
    ...pressQuotes.map((q) => `"${q.quote}" — ${q.source}`),
    ...topics.map((t) => t),
    "Stanford × Harvard",
    "Season 1",
  ];

  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-border bg-bg-elevated py-3.5" aria-hidden>
      <div className="ticker-track flex w-max gap-10">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10">
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
              {item}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-brand/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
