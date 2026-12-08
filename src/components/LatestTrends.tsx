"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ranges, trends } from "@/lib/data";

const BANDS = 5;

/** Video 0:38–0:41 — LATEST TRENDS: stacked photo deck that shuffles, range list, and a sliced glitch as you scroll on. */
export default function LatestTrends() {
  const root = useRef<HTMLElement>(null);
  const [order, setOrder] = useState(trends.map((_, i) => i));

  useEffect(() => {
    const t = setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), 2800);
    return () => clearInterval(t);
  }, []);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".lt-band").forEach((b, k) => {
        gsap.fromTo(
          b,
          { x: 0 },
          {
            // drift scales with the screen so the glitch stays legible on phones
            x: () => (k % 2 ? 1 : -1) * (40 + k * 18) * Math.min(1, window.innerWidth / 1200),
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "55% center", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          }
        );
      });
      gsap.from(".lt-word", {
        yPercent: 100,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white px-6 py-24 md:px-14">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr_0.8fr]">
        <div>
          <span className="rounded-full border border-black/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-black/60">Explore Collection</span>
          <h2 className="relative mt-6 font-display text-[22vw] uppercase leading-[0.86] lg:text-[9.5vw]">
            {/* sliced copies drift apart on scroll (glitch) */}
            {Array.from({ length: BANDS }).map((_, k) => (
              <span
                key={k}
                aria-hidden={k > 0}
                className={`lt-band block ${k === 0 ? "relative" : "absolute inset-0"}`}
                style={{ clipPath: `inset(${(k / BANDS) * 100}% 0 ${100 - ((k + 1) / BANDS) * 100}% 0)` }}
              >
                <span className="block overflow-hidden"><span className="lt-word block">Latest</span></span>
                <span className="block overflow-hidden"><span className="lt-word block">Trends</span></span>
              </span>
            ))}
          </h2>
          <a href="#arrivals" className="mt-6 inline-flex rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep">
            Discover Now
          </a>
          <h3 className="mt-10 font-serif text-2xl">Stories Behind The Drape</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/55">
            Every saree carries a story woven into its silk — inspired by tradition, shaped by the hands that finish its border.
          </p>
        </div>

        <div className="relative mx-auto h-[420px] w-[300px] md:h-[480px] md:w-[340px]">
          {order.map((idx, depth) => {
            const t = trends[idx];
            return (
              <motion.div
                key={t.label}
                className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)]"
                animate={{ rotate: depth === 0 ? 0 : depth % 2 ? 5 + depth : -4 - depth, x: depth * 14, y: depth * -10, scale: 1 - depth * 0.05, zIndex: 10 - depth, opacity: depth > 2 ? 0 : 1 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
              >
                <Image src={t.image} alt={t.label} fill sizes="340px" className="object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em]">{t.label}</span>
              </motion.div>
            );
          })}
        </div>

        <div>
          <h3 className="font-serif text-3xl">Explore The Range</h3>
          <ul className="mt-5 divide-y divide-black/10 border-y border-black/10">
            {ranges.map((r, k) => (
              <li key={r}>
                <a href="#rack" className="group flex items-center justify-between py-3.5 text-sm transition hover:pl-3 hover:text-maroon">
                  <span>{r}</span>
                  <span className="text-xs text-black/35 transition group-hover:text-gold">
                    {String(k + 1).padStart(2, "0")} <span className="inline-block transition group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
