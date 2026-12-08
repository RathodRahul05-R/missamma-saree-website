"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { museReels } from "@/lib/data";

const N = museReels.length;
const SPEED = 0.32; // cards per second while auto-playing

/** "Silk, in motion" — reel cards on a curved 3D arc that scrolls on its own (desktop + mobile). */
export default function MuseReels() {
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const pos = useRef(0); // current position, in cards (float)
  const target = useRef<number | null>(null); // where prev/next/tap is easing to
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const [center, setCenter] = useState(0);
  const centerRef = useRef(0);
  const visible = useRef(true);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { rootMargin: "100px" });
    if (ring.current) io.observe(ring.current);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (target.current !== null) {
        const d = target.current - pos.current;
        pos.current += d * Math.min(1, dt * 7);
        if (Math.abs(d) < 0.002) {
          pos.current = target.current;
          target.current = null;
        }
      } else if (playingRef.current && !drag.current && !reduce && visible.current) {
        pos.current += dt * SPEED;
      }
      layout();
      raf = requestAnimationFrame(frame);
    };

    const layout = () => {
      const w = ring.current?.clientWidth ?? 1000;
      const cardW = w < 640 ? 150 : w < 1024 ? 190 : 230;
      const p = pos.current;
      for (let i = 0; i < N; i++) {
        const el = cards.current[i];
        if (!el) continue;
        let d = i - p;
        d = ((((d + N / 2) % N) + N) % N) - N / 2; // wrap to [-N/2, N/2)
        const ad = Math.abs(d);
        // a wide arc: cards step outwards, shrink, sink back and turn towards the centre
        const x = Math.sign(d) * cardW * 1.14 * (ad - 0.035 * ad * ad);
        const z = -ad * ad * 14 - ad * 30;
        const rot = -d * 7;
        const sc = 1 - Math.min(0.45, ad * 0.08);
        el.style.width = cardW + "px";
        el.style.transform = `translate(-50%,-50%) translate3d(${x}px,0,${z}px) rotateY(${rot}deg) scale(${sc})`;
        const fade = ad > 5 ? Math.max(0, 1 - (ad - 5) / 0.8) : 1;
        el.style.opacity = String(fade);
        el.style.zIndex = String(100 - Math.round(ad * 4));
        el.style.pointerEvents = fade > 0.2 ? "auto" : "none";
        el.style.filter = `brightness(${1 - Math.min(0.3, ad * 0.05)})`;
        const bar = bars.current[i];
        if (bar) bar.style.width = ad < 0.5 ? `${(1 - ad * 2) * 100}%` : "0%";
      }
      const c = ((Math.round(p) % N) + N) % N;
      if (c !== centerRef.current) {
        centerRef.current = c;
        setCenter(c);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const go = (k: number) => {
    target.current = Math.round(target.current ?? pos.current) + k;
  };
  const focus = (i: number) => {
    let d = i - pos.current;
    d = ((((d + N / 2) % N) + N) % N) - N / 2;
    target.current = Math.round(pos.current + d);
  };

  return (
    <section id="motion" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="flex flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-14">
        <div>
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-black/60">
            <span className="h-px w-8 bg-gold" /> The Muse Reels
          </p>
          <h2 className="mt-3 text-5xl font-bold tracking-tight text-ink md:text-7xl">
            Silk, <span className="bg-gradient-to-r from-gold to-maroon bg-clip-text text-transparent">in motion.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <p className="max-w-md text-sm leading-relaxed text-black/55 md:text-right md:text-base">
            Drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea.
          </p>
          <div className="flex gap-3">
            <CtlBtn label="Previous reel" onClick={() => go(-1)}>
              <path d="M15 5l-7 7 7 7" />
            </CtlBtn>
            <CtlBtn label={playing ? "Pause" : "Play"} onClick={() => setPlaying((v) => !v)} dark>
              {playing ? <path d="M9 5v14M15 5v14" /> : <path d="M8 5l11 7-11 7z" fill="currentColor" />}
            </CtlBtn>
            <CtlBtn label="Next reel" onClick={() => go(1)}>
              <path d="M9 5l7 7-7 7" />
            </CtlBtn>
          </div>
        </div>
      </div>

      <div
        ref={ring}
        className="relative mt-10 h-[340px] touch-pan-y select-none sm:h-[400px] md:mt-14 md:h-[470px]"
        style={{ perspective: "1400px" }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, p: pos.current, moved: false };
          target.current = null;
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 6) drag.current.moved = true;
          pos.current = drag.current.p - dx / 180;
        }}
        onPointerUp={() => {
          if (drag.current?.moved) target.current = Math.round(pos.current);
          drag.current = null;
        }}
        onPointerLeave={() => {
          if (drag.current?.moved) target.current = Math.round(pos.current);
          drag.current = null;
        }}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {museReels.map((r, i) => {
            const on = i === center;
            return (
              <div
                key={r.title}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                onClick={() => !drag.current?.moved && focus(i)}
                className="absolute left-1/2 top-1/2 aspect-[9/16] cursor-pointer overflow-hidden rounded-2xl bg-wine shadow-[0_24px_50px_-20px_rgba(0,0,0,.55)] "
                style={{ width: 230, transform: "translate(-50%,-50%)" }}
              >
                <Image src={r.image} alt={r.title} fill sizes="(max-width:640px) 150px, 230px" className="object-cover" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/80" />
                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between text-[9px] font-semibold uppercase tracking-wider text-white md:inset-x-3 md:top-3 md:text-[11px]">
                  <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1 backdrop-blur">
                    <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-red-500" : "bg-gold-soft"}`} />
                    Reel {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-black/45 px-2 py-1 backdrop-blur">{r.time}</span>
                </div>
                {/* video symbol */}
                <span
                  className={`absolute left-1/2 top-[42%] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-all duration-500 ${
                    on ? "h-14 w-14 md:h-16 md:w-16" : "h-9 w-9 opacity-80"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className={on ? "ml-1 h-5 w-5" : "ml-0.5 h-3.5 w-3.5"} fill="currentColor" aria-hidden>
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                </span>
                <div className="absolute inset-x-3 bottom-3 text-white md:inset-x-4 md:bottom-4">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-gold-soft md:text-[10px]">{r.fabric}</p>
                  <p className="mt-0.5 text-base font-semibold leading-tight md:text-2xl">{r.title}</p>
                  <p className="mt-0.5 text-[10px] text-white/75 md:text-xs">{r.place}</p>
                  <span className="mt-2 block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                    <span
                      ref={(el) => {
                        bars.current[i] = el;
                      }}
                      className="block h-full w-0 rounded-full bg-gold-soft"
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CtlBtn({ children, label, onClick, dark }: { children: React.ReactNode; label: string; onClick: () => void; dark?: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`grid h-12 w-12 place-items-center rounded-full border transition md:h-14 md:w-14 ${
        dark ? "border-ink bg-ink text-white hover:bg-maroon-deep" : "border-black/15 bg-white text-ink hover:border-ink"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </button>
  );
}
