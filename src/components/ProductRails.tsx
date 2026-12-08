"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { bestSellers, inr, newArrivals, type Product } from "@/lib/data";
import { useCart } from "./Providers";
import { Eyebrow, Heart, Occasion, Stars } from "./ui";

function Card({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="group w-[220px] shrink-0 md:w-[250px]">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-ivory shadow-[0_10px_30px_-18px_rgba(0,0,0,.5)]">
        <Image src={p.image} alt={p.name} fill sizes="250px" className="object-cover transition duration-[1.1s] ease-silk group-hover:scale-110" />
        {p.tag && <span className="absolute left-3 top-3 rounded bg-maroon px-2 py-1 text-[10px] font-bold tracking-widest text-ivory">{p.tag}</span>}
        <Heart id={p.id} className="absolute right-3 top-3" />
        <button
          onClick={() => add({ id: p.id, name: p.name, price: p.price, image: p.image })}
          className="absolute inset-x-3 bottom-3 translate-y-[140%] rounded-full bg-ink/90 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-ivory backdrop-blur transition duration-500 ease-silk hover:bg-maroon group-hover:translate-y-0"
        >
          Quick Add
        </button>
      </div>
      <div className="mt-3 px-1">
        {p.rating && <Stars value={p.rating} />}
        <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
        <p className="text-xs text-black/45">{p.weave}</p>
        <Occasion value={p.occasion} className="mt-1" />
        <p className="mt-1 text-sm font-medium">
          {inr(p.price)}
          {p.mrp && <span className="ml-2 text-xs text-black/35 line-through">{inr(p.mrp)}</span>}
        </p>
      </div>
    </motion.article>
  );
}

function Rail({ items, reverse, dur }: { items: Product[]; reverse?: boolean; dur: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Same auto-scroll as the old CSS marquee (one loop per `dur`, hover pauses), plus
  // manual scrolling: mouse drag, trackpad / shift+wheel sideways scroll, touch swipe.
  useEffect(() => {
    const el = wrap.current;
    const tr = track.current;
    if (!el || !tr) return;
    const secs = parseFloat(dur) || 50;
    const dir = reverse ? 1 : -1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = reverse ? -tr.scrollWidth / 2 : 0;
    let v = 0; // fling velocity, px/s
    let hover = false;
    let raf = 0;
    let last = performance.now();
    const drag = { id: -1, sx: 0, sy: 0, lx: 0, lt: 0, on: false, moved: 0, axis: "" as "" | "x" | "y" };

    const wrapX = () => {
      const half = tr.scrollWidth / 2;
      if (half <= 0) return;
      x = ((x % half) - half) % half; // keep in (-half, 0]
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag.on) {
        const auto = still || hover ? 0 : dir * ((tr.scrollWidth / 2) / secs);
        x += (auto + v) * dt;
        v *= Math.pow(0.04, dt); // ease the fling out
        if (Math.abs(v) < 2) v = 0;
      }
      wrapX();
      tr.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // plain vertical wheel keeps scrolling the page
      e.preventDefault();
      e.stopPropagation();
      x -= dx;
      v = 0;
    };
    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && (hover = true);
    const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && (hover = false);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      Object.assign(drag, { id: e.pointerId, sx: e.clientX, sy: e.clientY, lx: e.clientX, lt: performance.now(), on: false, moved: 0, axis: "" });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== drag.id) return;
      const ddx = e.clientX - drag.sx;
      const ddy = e.clientY - drag.sy;
      if (!drag.axis) {
        if (Math.abs(ddx) < 6 && Math.abs(ddy) < 6) return;
        drag.axis = Math.abs(ddx) > Math.abs(ddy) ? "x" : "y";
        if (drag.axis === "x") {
          drag.on = true;
          v = 0;
          el.setPointerCapture(e.pointerId);
        }
      }
      if (drag.axis !== "x") return;
      const now = performance.now();
      const step = e.clientX - drag.lx;
      x += step;
      drag.moved += Math.abs(step);
      const t = Math.max(1, now - drag.lt);
      v = v * 0.4 + (step / t) * 1000 * 0.6;
      drag.lx = e.clientX;
      drag.lt = now;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== drag.id) return;
      drag.id = -1;
      if (drag.on && performance.now() - drag.lt > 80) v = 0;
      drag.on = false;
    };
    // a drag must not also press Quick Add / the heart
    const onClick = (e: MouseEvent) => {
      if (drag.moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        drag.moved = 0;
      }
    };
    const noGhost = (e: DragEvent) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", noGhost);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", noGhost);
    };
  }, [dur, reverse]);

  return (
    <div ref={wrap} className="mask-fade-x overflow-hidden py-4" style={{ touchAction: "pan-y" }}>
      <div ref={track} className="flex w-max will-change-transform">
        {[...items, ...items].map((p, i) => (
          <div key={p.id + i} className="pr-6" aria-hidden={i >= items.length}>
            <Card p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Video 0:13–0:16 — auto-scrolling New Arrivals / Best Sellers rails; hover pauses, lifts and reveals Quick Add. */
export default function ProductRails() {
  return (
    <section id="arrivals" className="bg-white py-20">
      <div className="flex items-end justify-between px-6 md:px-14">
        <div>
          <Eyebrow>Fresh from the loom</Eyebrow>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">New Arrivals</h2>
        </div>
        <a href="#rack" className="text-xs uppercase tracking-[0.3em] text-black/55 hover:text-maroon">View all →</a>
      </div>
      <Rail items={newArrivals} dur="55s" />

      <div className="mt-12 flex items-end justify-between px-6 md:px-14">
        <div>
          <Eyebrow>Chosen again and again</Eyebrow>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">Best Sellers</h2>
        </div>
        <a href="#rack" className="text-xs uppercase tracking-[0.3em] text-black/55 hover:text-maroon">Shop best sellers →</a>
      </div>
      <Rail items={bestSellers} dur="60s" reverse />
    </section>
  );
}
