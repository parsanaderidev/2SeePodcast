"use client";

type WaveformProps = {
  playing?: boolean;
  progress?: number;
  bars?: number;
};

export function Waveform({ playing = false, progress = 0, bars = 32 }: WaveformProps) {
  return (
    <div className="flex h-9 items-end gap-[2px]" aria-hidden>
      {Array.from({ length: bars }, (_, i) => {
        const base = 22 + ((i * 13 + 7) % 55);
        const played = (i / bars) * 100 < progress;
        return (
          <div
            key={i}
            className={`w-[3px] rounded-full transition-all duration-300 ${
              played ? "bg-brand" : "bg-border-strong"
            }`}
            style={{
              height: `${playing && played ? base + 8 : base}%`,
              transitionDelay: playing ? `${i * 12}ms` : "0ms",
            }}
          />
        );
      })}
    </div>
  );
}
