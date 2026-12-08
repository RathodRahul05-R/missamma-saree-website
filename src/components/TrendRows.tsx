"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { inr, seasonal, trendOfDay, type Product } from "@/lib/data";
import { useCart } from "./Providers";
import { Occasion } from "./ui";

function Mini({ p }: { p: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState("M");
  return (
    <div className="group mr-5 flex w-[330px] shrink-0 items-center gap-4 rounded-2xl border border-black/5 bg-white p-3 shadow-[0_12px_30px_-20px_rgba(0,0,0,.4)] transition hover:border-gold/50 hover:shadow-[0_20px_40px_-20px_rgba(201,162,74,.6)]">
      <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl">
        <Image src={p.image} alt={p.name} fill sizes="96px" className="object-cover transition duration-700 group-hover:scale-110" />
        <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/90 px-1.5 text-[10px] font-semibold">★ {p.rating}</span>
      </div>
      <div className="flex-1">
        <p className="font-serif text-lg leading-tight">{p.name}</p>
        <p className="text-[11px] text-black/45">{p.weave} · blouse size</p>
        <Occasion value={p.occasion} className="mt-1" />
        <div className="mt-2 flex gap-1">
          {["S", "M", "L", "XL"].map((s) => (
            <button key={s} onClick={() => setSize(s)} className={`h-6 min-w-6 rounded px-1 text-[10px] transition ${size === s ? "bg-ink text-white" : "border border-black/15 hover:border-ink"}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm font-semibold">{inr(p.price)}</span>
          <motion.button
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => add({ id: p.id + size, name: `${p.name} · ${size}`, price: p.price, image: p.image })}
            className="grid h-9 w-9 place-items-center rounded-full bg-saffron text-lg font-bold text-maroon-deep shadow-md"
            aria-label={`Add ${p.name}`}
          >
            +
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function Row({ title, items, reverse }: { title: string; items: Product[]; reverse?: boolean }) {
  return (
    <div className="mt-10">
      <h3 className="flex items-center gap-3 px-6 font-serif text-3xl md:px-14 md:text-4xl">
        <span className="h-8 w-[3px] bg-gold" />
        {title}
      </h3>
      <div className="marquee-pause mask-fade-x mt-5 overflow-hidden py-3">
        <div className={`marquee ${reverse ? "reverse" : ""}`} style={{ "--dur": "50s" } as React.CSSProperties}>
          {[...items, ...items, ...items, ...items].map((p, i) => (
            <Mini key={p.id + i} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Video 0:21–0:24 — "Trend of the Day" and "Seasonal Special" rows gliding in opposite directions. */
export default function TrendRows() {
  return (
    <section className="bg-white pb-20 pt-6">
      <Row title="Trend of the Day" items={trendOfDay} />
      <Row title="Seasonal Special" items={seasonal} reverse />
    </section>
  );
}
