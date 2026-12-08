"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { inr, lookItems, looks } from "@/lib/data";
import { useCart } from "./Providers";
import { Arrow, Eyebrow, Heart, Occasion, Stars } from "./ui";

const SIZES = ["XS", "S", "M", "L", "XL"];

/**
 * PROMPTS §3 "Try the Look" + video 0:25–0:31 "Change look":
 * centre model sharp, neighbours blurred; change-look thumbnails; details / in-this-look panel; curved add-to-cart.
 */
export default function TryTheLook() {
  const { add } = useCart();
  const [pos, setPos] = useState(0);
  const [tab, setTab] = useState<"details" | "look">("details");
  const [size, setSize] = useState("M");
  const [color, setColor] = useState(0);
  const [paused, setPaused] = useState(false);
  const [added, setAdded] = useState(false);
  const wheelLock = useRef(0);
  const n = looks.length;
  const idx = ((pos % n) + n) % n;
  const go = useCallback((d: number) => {
    setPos((v) => v + d);
    setColor(0);
  }, []);
  const jump = (k: number) => {
    let d = k - idx;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    go(d);
  };
  const look = looks[idx];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [paused, go]);


  const items = lookItems.map((it, k) => (k === 0 ? { ...it, name: look.name, price: look.price, image: look.image } : it));
  const full = items.reduce((s, i) => s + i.price, 0);
  const bundle = Math.round(full * 0.9);

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return;
    const now = Date.now();
    if (now - wheelLock.current < 650) return;
    wheelLock.current = now;
    go(e.deltaX > 0 ? 1 : -1);
  };

  const addLook = () => {
    add({ id: look.id + size, name: `${look.name} · ${size}`, price: look.price, image: look.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section id="look" className="relative overflow-hidden bg-white px-6 py-24 md:px-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid gap-10 lg:grid-cols-[120px_1fr_380px]">
        {/* change look thumbs */}
        <div className="order-2 flex gap-3 lg:order-1 lg:flex-col lg:pt-40">
          <p className="hidden -rotate-6 font-script text-3xl text-maroon lg:block">Change look</p>
          {looks.map((l, k) => (
            <button
              key={l.id}
              onClick={() => jump(k)}
              className={`relative h-28 w-20 overflow-hidden rounded-xl border-2 bg-white transition duration-500 ${k === idx ? "scale-105 border-maroon shadow-lg" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image src={l.image} alt={l.name} fill sizes="80px" className="object-contain" />
            </button>
          ))}
        </div>

        {/* stage */}
        <div className="order-1 lg:order-2">
          <Eyebrow>Styled head to toe</Eyebrow>
          <h2 className="mt-3 font-display text-6xl uppercase md:text-8xl">
            Try the <span className="text-maroon">Look.</span>
          </h2>
          <p className="mt-2 text-black/55">Three Hyderabad favourites, styled head to toe. Drag, scroll or tap a look.</p>

          <motion.div
            className="relative mt-6 h-[520px] touch-pan-y select-none md:h-[600px]"
            onWheel={onWheel}
            onPanEnd={(_, info) => Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)}
          >
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-script text-[16vw] leading-none text-maroon/[0.06] lg:text-[11vw]">
              New Drop
            </span>
            <AnimatePresence initial={false}>
              {[-2, -1, 0, 1, 2].map((o) => {
                const p = pos + o;
                const l = looks[((p % n) + n) % n];
                const a = Math.abs(o);
                return (
                  <motion.button
                    key={p}
                    onClick={() => o !== 0 && go(o)}
                    className="absolute bottom-0 left-1/2 h-full w-[46%] max-w-[330px]"
                    initial={{ x: `calc(-50% + ${Math.sign(o) * 3 * 58}%)`, opacity: 0, scale: 0.6, filter: "blur(12px)" }}
                    animate={{
                      x: `calc(-50% + ${o * 58}%)`,
                      scale: 1 - a * 0.16,
                      opacity: a === 2 ? 0.25 : a === 1 ? 0.7 : 1,
                      filter: `blur(${a * 5}px)`,
                      zIndex: 10 - a,
                    }}
                    exit={{ opacity: 0, scale: 0.6, filter: "blur(12px)" }}
                    transition={{ type: "spring", stiffness: 110, damping: 20 }}
                    style={{ transformOrigin: "50% 100%", mixBlendMode: "multiply" }}
                    aria-label={l.name}
                  >
                    <Image src={l.image} alt={l.name} fill sizes="330px" className="object-contain object-bottom" />
                    <span className="absolute -bottom-2 left-1/2 h-5 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/15 blur-md" />
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="mt-6 flex items-center justify-between text-xs text-black/50">
            <button onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition hover:bg-ink hover:text-white">
              <Arrow className="h-4 w-4 rotate-180" />
            </button>
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-1.5">
                {looks.map((_, k) => (
                  <span key={k} className={`h-[3px] rounded transition-all duration-500 ${k === idx ? "w-10 bg-maroon" : "w-4 bg-black/15"}`} />
                ))}
              </div>
              <span>
                {idx + 1} of {n} · {look.name}
              </span>
            </div>
            <button onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition hover:bg-ink hover:text-white">
              <Arrow />
            </button>
          </div>
        </div>

        {/* panel */}
        <div className="order-3 lg:border-l lg:border-black/10 lg:pl-8">
          <div className="mb-6 flex gap-1 rounded-full bg-black/5 p-1 text-xs font-medium">
            {(["details", "look"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className="relative flex-1 rounded-full py-2">
                {tab === t && <motion.span layoutId="look-tab" className="absolute inset-0 rounded-full bg-white shadow" />}
                <span className="relative">{t === "details" ? "Details" : "In this look"}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "details" ? (
              <motion.div key={"d" + look.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                <Stars value={look.rating} /> <span className="text-xs text-black/40">({look.reviews} reviews)</span>
                <h3 className="mt-2 font-serif text-4xl uppercase leading-none tracking-wide">{look.name}</h3>
                <Occasion value={look.occasion} className="mt-2" />
                <p className="mt-3 text-xl font-medium">
                  {inr(look.price)}
                  {look.mrp && <span className="ml-2 text-sm text-black/35 line-through">{inr(look.mrp)}</span>}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-black/60">{look.desc}</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-black/55">
                  {["Silk Mark certified", "Blouse piece included", "Fall & pico done", "Free shipping"].map((f) => (
                    <span key={f} className="flex items-center gap-1.5">
                      <span className="text-gold">✦</span>
                      {f}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em]">Select blouse size</p>
                <div className="mt-2 flex gap-2">
                  {SIZES.map((s) => (
                    <button key={s} onClick={() => setSize(s)} className={`h-10 w-10 rounded-lg border text-xs transition ${size === s ? "border-ink bg-ink text-white" : "border-black/15 hover:border-ink"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.25em]">Select colour</p>
                <div className="mt-2 flex gap-2">
                  {look.colors.map((c, k) => (
                    <button key={c} onClick={() => setColor(k)} aria-label={`Colour ${k + 1}`} className={`h-10 w-10 rounded-lg border-2 p-0.5 transition ${color === k ? "border-maroon" : "border-transparent"}`}>
                      <span className="block h-full w-full rounded-md" style={{ background: c }} />
                    </button>
                  ))}
                </div>
                {/* curved, tilted add-to-cart (video 0:27) */}
                <motion.button
                  onClick={addLook}
                  whileHover={{ rotate: -10, scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 flex -rotate-[14deg] items-center gap-4 rounded-full bg-maroon py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-[0.2em] text-ivory shadow-[0_18px_30px_-12px_rgba(110,15,31,.7)]"
                >
                  {added ? "Added to cart" : "Add to cart"}
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ivory text-maroon">
                    <Arrow />
                  </span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div key="l" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                <ul className="divide-y divide-black/10">
                  {items.map((it, k) => (
                    <motion.li key={it.kind} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.05 }} className="flex items-center gap-3 py-3">
                      <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-ivory">
                        <Image src={it.image} alt={it.name} fill sizes="56px" className="object-cover" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[10px] uppercase tracking-[0.25em] text-black/40">Missamma · {it.kind}</span>
                        <span className="block text-sm leading-tight">{it.name}</span>
                        <span className="text-xs text-black/55">{inr(it.price)}</span>
                      </span>
                      <Heart id={"li" + k + it.name} className="h-8 w-8 shadow-none" />
                      <button
                        onClick={() => add({ id: it.kind + it.name, name: it.name, price: it.price, image: it.image })}
                        className="grid h-8 w-8 place-items-center rounded-full border border-black/15 text-lg leading-none transition hover:rotate-90 hover:bg-ink hover:text-white"
                        aria-label={`Add ${it.name}`}
                      >
                        +
                      </button>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-sm">Complete the look</p>
                    <p className="text-xs text-black/45">Bundle all {items.length} pieces · save 10%</p>
                  </div>
                  <p>
                    <span className="mr-2 text-xs text-black/35 line-through">{inr(full)}</span>
                    <span className="text-xl font-semibold">{inr(bundle)}</span>
                  </p>
                </div>
                <button
                  onClick={() => add({ id: "bundle-" + look.id, name: `Full look · ${look.name}`, price: bundle, image: look.image })}
                  className="group mt-4 flex w-full items-center justify-between rounded-full bg-maroon py-2 pl-6 pr-2 font-medium text-ivory transition hover:bg-maroon-deep"
                >
                  Add full look to bag
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-maroon transition group-hover:scale-110">🛍</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
