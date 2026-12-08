"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "./ui";

const COUNT = 103; // frames
const FW = 1216; // source resolution of the film (every frame is the original JPEG, untouched)
const FH = 684;
// relative path so the page also works under a sub-folder; "v5" in the path busts old browser caches
const frameSrc = (i: number) => `film/v5/f-${String(i + 1).padStart(3, "0")}.jpg`;

/**
 * Home-page opener: the Missamma store film (103 frames; 1280×720 source, trimmed to 1216×684 to drop the generator watermark) scrubbed by scroll on a pinned canvas.
 * 0.00–0.35 glide into the showroom · 0.35–0.60 past the green-silk mannequin ·
 * 0.60–1.00 the two women in red silk come into view — hero copy lands on the right.
 * Playback eases toward the scroll position one crisp frame at a time (no blending), so it glides without softening.
 */
const chapters = [
  { in: -0.1, out: 0.17, cls: "items-end justify-center pb-40 md:pb-44 text-center" },
  { in: 0.22, out: 0.38, cls: "items-end justify-start" },
  { in: 0.42, out: 0.56, cls: "items-end md:items-center justify-start md:justify-end md:text-right" },
  { in: 0.7, out: 1.1, cls: "items-end justify-start md:justify-end md:text-right" },
];

export default function ScrollFilm() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d", { alpha: false })!;
    const caps = Array.from(root.current!.querySelectorAll<HTMLDivElement>("[data-cap]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: HTMLImageElement[] = [];
    const ready: boolean[] = [];
    let target = 0; // frame the scroll asks for (float)
    let shown = -1; // eased playhead (float)
    let painted = -1; // whole frame currently on the canvas
    let raf = 0;

    const nearestReady = (f: number) => {
      if (ready[f]) return f;
      for (let d = 1; d < COUNT; d++) {
        if (ready[f - d]) return f - d;
        if (ready[f + d]) return f + d;
      }
      return -1;
    };

    // One sharp frame at a time — no cross-fading, so nothing is ever ghosted or softened.
    const draw = (f: number) => {
      const img = frames[f];
      const w = cv.width, h = cv.height;
      // the opening shots are framed with dark edges — push in a little so the silk fills the screen
      const zoom = 1;
      const s = Math.max(w / FW, h / FH) * zoom;
      const iw = FW * s, ih = FH * s;
      const dy = Math.min(0, Math.max(h - ih, h / 2 - (zoom > 1 ? 0.45 : 0.5) * ih));
      // On narrow screens the frame is cropped hard, so follow the subject:
      // centre of the aisle first, then glide right to the bride (the pair sits just left of centre, x ≈ 0.46) as she appears.
      const k = Math.min(1, Math.max(0, (f - 60) / 30));
      const focal = 0.5 - 0.04 * k * k * (3 - 2 * k);
      const dx = Math.min(0, Math.max(w - iw, w / 2 - focal * iw));
      ctx.drawImage(img, 0, 0, FW, FH, dx, dy, iw, ih);
    };

    const paint = (pos: number, force = false) => {
      const f = nearestReady(Math.min(COUNT - 1, Math.max(0, Math.round(pos))));
      if (f < 0 || (f === painted && !force)) return;
      painted = f;
      draw(f);
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      // ease the playhead toward the scroll position so playback glides like video
      shown = reduce || shown < 0 ? target : shown + (target - shown) * 0.18;
      if (Math.abs(target - shown) < 0.05) shown = target;
      paint(shown);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      paint(Math.max(0, shown), true);
    };

    // load in order, six at a time, decoding off the main thread
    for (let i = 0; i < COUNT; i++) {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        ready[i] = true;
        const want = Math.round(Math.max(0, shown));
        if (painted < 0 || Math.abs(i - want) < Math.abs(painted - want)) paint(want, true);
      };
      frames[i] = im;
    }
    let q = 0;
    const next = () => {
      if (q >= COUNT) return;
      const i = q++;
      frames[i].addEventListener("load", next, { once: true });
      frames[i].addEventListener("error", next, { once: true });
      frames[i].src = frameSrc(i);
    };
    for (let c = 0; c < 6; c++) next();
    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(loop);

    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "+=500%",
      pin: true,
      refreshPriority: 10, // first on the page: measure before any pin below it
      onUpdate: (self) => {
        const p = self.progress;
        target = p * (COUNT - 1);
        if (bar.current) bar.current.style.transform = `scaleY(${p})`;
        if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - p * 12));
        chapters.forEach((c, i) => {
          const el = caps[i];
          if (!el) return;
          const fade = 0.04;
          const a = Math.min(1, Math.max(0, (p - c.in) / fade), Math.max(0, (c.out - p) / fade));
          el.style.opacity = String(a);
          el.style.transform = `translateY(${(1 - a) * 30}px)`;
          el.style.pointerEvents = a > 0.5 ? "auto" : "none";
        });
      },
    });

    return () => {
      st.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="top" ref={root} className="relative h-[100svh] overflow-hidden bg-[#1a0306] text-ivory">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      <div data-chrome className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35" />

      {/* 1 · the silk */}
      <div data-chrome data-cap="0" className={`absolute inset-0 flex p-6 md:p-14 ${chapters[0].cls}`}>
        <div className="rounded-full bg-black/30 px-10 py-5 backdrop-blur-sm">
          <p className="font-script text-6xl text-gold-soft drop-shadow-[0_4px_24px_rgba(0,0,0,.6)] md:text-8xl">Missamma</p>
          <p className="mt-1 text-xs uppercase tracking-[0.5em]">Saree House · Hyderabad</p>
        </div>
      </div>

      {/* 2 · silk draws back */}
      <div data-chrome data-cap="1" className={`absolute inset-0 flex px-6 pb-24 opacity-0 md:px-14 md:pb-28 ${chapters[1].cls}`}>
        <div className="max-w-md">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold-soft">Right here in Hyderabad</p>
          <p className="mt-3 font-serif text-5xl leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,.7)] md:text-6xl">Step inside — every shelf holds a new story.</p>
        </div>
      </div>

      {/* 3 · showroom */}
      <div data-chrome data-cap="2" className={`absolute inset-0 flex px-6 opacity-0 md:px-14 ${chapters[2].cls}`}>
        <div className="max-w-sm rounded-2xl bg-black/35 p-6 backdrop-blur">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold-soft">The showroom</p>
          <p className="mt-2 font-serif text-4xl italic leading-tight">Ten thousand silks, folded with care.</p>
          <p className="mt-3 text-sm text-ivory/75">Gadwal, Pochampally, Kanjivaram, Banarasi — every loom of the South under one roof.</p>
        </div>
      </div>

      {/* 4 · hero */}
      <div data-chrome data-cap="3" className={`absolute inset-0 flex px-6 pb-28 opacity-0 md:px-14 md:pb-32 ${chapters[3].cls}`}>
        <div className="max-w-2xl">
          <p className="mb-4 flex w-fit items-center gap-2 rounded-full md:ml-auto border border-white/25 bg-black/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Tradition meets tomorrow
          </p>
          <h1 className="font-serif text-[14vw] font-medium leading-[0.9] drop-shadow-[0_6px_30px_rgba(0,0,0,.6)] md:text-[7.5vw]">
            More<br />
            Than a <span className="text-gradient-gold">Saree</span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-4 md:justify-end">
            <a href="#arrivals" className="group flex items-center gap-3 rounded-full bg-saffron py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.2em] text-maroon-deep shadow-[0_10px_30px_-8px_rgba(242,194,48,.7)] transition hover:bg-gold-soft">
              Explore Collections
              <span className="grid h-9 w-9 place-items-center rounded-full bg-maroon-deep text-saffron transition group-hover:translate-x-1"><Arrow /></span>
            </a>
            <a href="#visit" className="rounded-full border border-white/40 bg-black/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur transition hover:border-gold hover:text-gold-soft">
              Visit the store
            </a>
          </div>
        </div>
      </div>

      {/* badges + progress */}
      <div data-chrome className="absolute inset-x-0 bottom-16 md:bottom-0 flex items-center justify-between gap-4 border-t border-white/10 bg-black/30 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory/80 backdrop-blur md:px-14">
        <div className="flex gap-6">
          {["100% Authentic Weaves", "Free Shipping", "Easy Returns", "Silk Mark Certified"].map((b, k) => (
            <span key={b} className={`items-center gap-2 ${k > 1 ? "hidden md:flex" : "flex"}`}><span className="text-gold">✦</span>{b}</span>
          ))}
        </div>
      </div>
      <div data-chrome className="absolute right-4 top-1/2 h-40 w-[3px] -translate-y-1/2 overflow-hidden rounded bg-white/20 md:right-8">
        <div ref={bar} className="h-full w-full origin-top scale-y-0 bg-gold" />
      </div>
      <div data-chrome ref={hint} className="pointer-events-none absolute bottom-20 left-1/2 hidden md:flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em]">
        Scroll to unveil the store
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
