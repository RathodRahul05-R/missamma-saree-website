"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCart } from "./Providers";
import { Eyebrow } from "./ui";
import { inr, silks } from "@/lib/data";

function TiltCard({ s, i, total }: { s: (typeof silks)[number]; i: number; total: number }) {
  const { add } = useCart();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 200, damping: 18 });
  const glareX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(my, [0, 1], ["0%", "100%"]);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.75), transparent 55%)`);
  const mid = (total - 1) / 2;
  const o = i - mid;

  return (
    <motion.div
      className="relative -mx-4 shrink-0 first:ml-0 md:-mx-3"
      style={{ rotate: o * 5, y: Math.abs(o) * Math.abs(o) * 14, zIndex: 10 - Math.abs(Math.round(o)) }}
      initial={{ opacity: 0, y: 200, rotate: 0 }}
      whileInView={{ opacity: 1, y: Math.abs(o) * Math.abs(o) * 14, rotate: o * 5 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ type: "spring", stiffness: 70, damping: 14, delay: Math.abs(o) * 0.08 }}
      whileHover={{ zIndex: 30, y: -24 }}
    >
      <motion.button
        aria-label={`Add ${s.name} to bag`}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        onClick={() => add({ id: s.id, name: s.name, price: s.price, image: s.image })}
        whileTap={{ scale: 0.94 }}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="relative block h-[380px] w-[250px] overflow-hidden rounded-[26px] shadow-[0_30px_50px_-25px_rgba(0,0,0,.55)] md:h-[440px] md:w-[290px]"
      >
        <span className="absolute inset-0" style={{ background: s.bg }} />
        <Image src={s.image} alt={s.name} fill sizes="290px" className="object-cover" />
        <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-maroon backdrop-blur">
          <span>✦ For {s.occasion}</span>
          <span className="text-ink">{inr(s.price)}</span>
        </span>
        <motion.span
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ background: glare }}
        />
      </motion.button>
    </motion.div>
  );
}

/** PROMPTS §4 — fanned arc of bold silk cards that tilt toward the cursor and press on click. */
export default function PickASilk() {
  return (
    <section className="overflow-hidden bg-white py-24">
      <div className="flex flex-col justify-between gap-4 px-6 md:flex-row md:items-end md:px-14">
        <div>
          <Eyebrow>Colour first</Eyebrow>
          <h2 className="mt-3 font-display text-6xl uppercase md:text-8xl">
            Pick a <span className="text-maroon">Silk</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-black/55 md:text-right">
          Tilt a card, press it, poke the silk. Tap a card to drop that saree straight into your bag.
        </p>
      </div>
      <div className="no-scrollbar mt-14 flex justify-start overflow-x-auto px-10 pb-16 pt-6 lg:justify-center">
        {silks.map((s, i) => (
          <TiltCard key={s.id} s={s} i={i} total={silks.length} />
        ))}
      </div>
    </section>
  );
}
