import { tickerItems } from "@/lib/data";

/** Video 0:07 — maroon band of gold italic promises, scrolling forever. */
export default function Ticker({ reverse = false, tilt = 0 }: { reverse?: boolean; tilt?: number }) {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div className="relative z-10 overflow-hidden bg-maroon py-3.5 shadow-[0_10px_30px_-12px_rgba(110,15,31,.6)]" style={{ transform: `rotate(${tilt}deg)` }}>
      <div className={`marquee ${reverse ? "reverse" : ""}`} style={{ "--dur": "45s" } as React.CSSProperties}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-serif text-lg italic text-ivory/95">
                <span className="px-6">{t}</span>
                <span className="text-sm not-italic text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
