"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Opening curtain, built in code (no video frames):
 * 0.0–1.0s  a red Kanjivaram-style silk drape sweeps in from the right — its ornate zari border
 *            leads, rippling in curves — and settles flat over the whole screen
 * 1.0–2.0s  it holds while the Missamma mark fades up
 * 2.0–3.0s  the drape is drawn back from the bottom-right corner along a curved fold, revealing the store film
 * Full-screen on every device (100svh), page scrolling is locked until it finishes.
 */
export default function SilkIntro() {
  const [done, setDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const cloth = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("intro-on");
      const d = gsap.delayedCall(0, () => setDone(true));
      return () => {
        d.kill();
      };
    }
    const html = document.documentElement;
    const stopScroll = (e: Event) => e.preventDefault();
    const lenis = () => (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    window.addEventListener("wheel", stopScroll, { passive: false });
    window.addEventListener("touchmove", stopScroll, { passive: false });
    lenis()?.stop();

    const release = () => {
      html.classList.remove("intro-on");
      html.style.overflow = "";
      window.removeEventListener("wheel", stopScroll);
      window.removeEventListener("touchmove", stopScroll);
      lenis()?.start();
    };

    // Shape of the drape, redrawn every frame:
    //  · amp/phase — the rippling, curved leading edge while it sweeps in (settles flat once it covers)
    //  · c         — the curved fold that peels it back from the bottom-right corner on the way out
    const narrow = window.innerWidth < 768;
    const A = narrow ? 6 : 3; // % of width
    const BW = narrow ? 20 : 9; // zari border width, % of width
    const st = { c: 1.15, amp: A, phase: 0 };
    const wave = (v: number) =>
      st.amp * (0.5 + 0.5 * Math.sin(Math.PI * 2 * 1.15 * v + st.phase)) +
      st.amp * 0.4 * (0.5 + 0.5 * Math.sin(Math.PI * 2 * 2.6 * v - st.phase * 1.3));
    const peelX = (v: number) => {
      const u = (st.c - 0.42 * v + 0.07 * Math.sin(Math.PI * v) + 0.015 * Math.sin(v * 9 + st.c * 6)) / 0.58;
      return Math.min(1, Math.max(0, u)) * 100;
    };
    const render = () => {
      const N = 32;
      const left: string[] = [];
      const right: string[] = [];
      const bandR: string[] = [];
      const bandW = BW + A * 1.4;
      for (let i = 0; i <= N; i++) {
        const v = i / N;
        const y = (v * 100).toFixed(2);
        const w = wave(v);
        left.push(`${w.toFixed(2)}% ${y}%`);
        right.unshift(`${Math.max(w, peelX(v)).toFixed(2)}% ${y}%`);
        bandR.push(`${(((w + BW) / bandW) * 100).toFixed(2)}% ${y}%`);
      }
      if (panel.current) panel.current.style.clipPath = `polygon(${[...left, ...right].join(",")})`;
      if (band.current) {
        band.current.style.width = `${bandW}%`;
        band.current.style.clipPath = `polygon(0% 0%, ${bandR.join(",")}, 0% 100%)`;
      }
    };
    render();

    const tl = gsap.timeline({
      onComplete: () => {
        release();
        setDone(true);
      },
    });
    // smooth-scroll starts after this component mounts, so pause it on the first tick too
    tl.call(() => lenis()?.stop(), [], 0.02)
      .fromTo(panel.current, { x: 0, xPercent: 100 }, { x: 0, xPercent: 0, duration: 1, ease: "power3.inOut" }, 0)
      // the leading edge ripples in curves while it travels, then lies flat
      .to(st, { phase: Math.PI * 2 * 0.9, duration: 1.15, ease: "none", onUpdate: render }, 0)
      .to(st, { amp: 0, duration: 0.45, ease: "power2.out", onUpdate: render }, 0.75)
      // the weave drifts a little against the sweep, like fabric settling
      .fromTo(cloth.current, { xPercent: -6, scale: 1.08 }, { xPercent: 0, scale: 1.02, duration: 1.4, ease: "power2.out" }, 0)
      .fromTo(mark.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.9)
      .to(mark.current, { autoAlpha: 0, y: -20, duration: 0.4, ease: "power2.in" }, 1.9)
      // exit: the drape is drawn back from the bottom-right corner toward the top-left,
      // along a soft curved fold — not a straight pull-up
      .to(st, { c: -0.25, duration: 1.05, ease: "power1.inOut", onUpdate: render }, 2)
      .to(cloth.current, { xPercent: -5, yPercent: -5, rotate: -2, duration: 1.05, ease: "power1.inOut" }, 2);

    return () => {
      tl.kill();
      release();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={wrap} className="fixed inset-0 z-[200] h-[100svh] w-full overflow-hidden drop-shadow-[-14px_-10px_22px_rgba(0,0,0,.55)]" aria-hidden>
      <div ref={panel} className="absolute inset-0 overflow-hidden shadow-[-30px_0_60px_rgba(0,0,0,.45)]" style={{ transform: "translateX(100%)" }}>
        <div
          ref={cloth}
          className="absolute inset-0 bg-[#c4140f] bg-cover bg-center"
          style={{ backgroundImage: "url(images/intro-silk.jpg)" }}
        />
        {/* soft fold shading so it reads as draped silk, not a flat picture */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,.28)_0%,transparent_18%,rgba(255,255,255,.06)_38%,transparent_55%,rgba(0,0,0,.18)_100%)]" />
        {/* zari selvedge on the leading edge and along the hem that lifts last */}
        <div className="absolute inset-0 drop-shadow-[6px_0_10px_rgba(0,0,0,.4)]">
          <div
            ref={band}
            className="absolute inset-y-0 left-0 w-[12%] bg-[#b8860b] bg-repeat-y"
            style={{ backgroundImage: "url(images/intro-zari.jpg)", backgroundSize: "100% auto" }}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-b from-[#f4c64a] via-[#d4a017] to-[#7a4a06] md:h-3" />

        <div ref={mark} className="invisible absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="rounded-full bg-black/35 px-10 py-6 backdrop-blur-sm md:px-14">
            <p className="font-script text-6xl text-gold-soft drop-shadow-[0_4px_24px_rgba(0,0,0,.6)] md:text-8xl">Missamma</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.5em] text-ivory md:text-xs">Saree House · Hyderabad</p>
          </div>
        </div>
      </div>
    </div>
  );
}
