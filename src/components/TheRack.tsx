"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { inr, rack, rackBlouse } from "@/lib/data";
import { useCart } from "./Providers";
import { Arrow, Eyebrow, Heart, Occasion } from "./ui";

const SRC_W = 1420; // rack photo width
const SRC_H = 423;
const VW = 1640; // virtual rail width (photo + blouse hanger)
const VH = 440;

type Item = {
  id: string;
  name: string;
  cat: string;
  price: number;
  x0: number;
  x1: number;
  image?: string;
  detail?: string;
};

const items: Item[] = [
  ...rack.map((r) => {
    const wide = r.hook === 835;
    return {
      id: r.id,
      name: r.name,
      cat: r.cat,
      price: r.price,
      x0: Math.max(0, r.hook - (wide ? 125 : 100)),
      x1: Math.min(SRC_W, r.hook + (wide ? 125 : 85)),
      detail: "detail" in r ? r.detail : undefined,
    };
  }),
  { ...rackBlouse, x0: 1430, x1: 1640, detail: rackBlouse.image },
];

const cats = ["All pieces", "Silk Sarees", "Checked Sarees", "Zari & Brocade", "Blouses"];

/** One hanger, cut out of the rack photo with a transparent background (public/images/rack-N.png). */
function Slice({ it, big = false }: { it: Item; big?: boolean }) {
  const src = it.image ?? `/images/rack-${it.id.replace("rk", "")}.png`;
  return <Image src={src} alt={it.name} fill sizes={big ? "420px" : "220px"} className="object-contain object-top" />;
}

/** PROMPTS §5–6 — chrome rail of hangers, filter chips, hover lift, click to lift a piece off the rail. */
export default function TheRack() {
  const { add } = useCart();
  const [cat, setCat] = useState("All pieces");
  const [hover, setHover] = useState<Item | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [side, setSide] = useState<"front" | "back">("front");
  const [size, setSize] = useState<string | null>(null);

  const visible = useMemo(() => items.filter((i) => cat === "All pieces" || i.cat === cat), [cat]);
  const count = (c: string) => (c === "All pieces" ? items.length : items.filter((i) => i.cat === c).length);

  const step = (d: number) => {
    if (open === null) return;
    const vi = visible.findIndex((v) => v.id === items[open].id);
    const next = visible[(vi + d + visible.length) % visible.length];
    setOpen(items.indexOf(next));
    setSide("front");
    setSize(null);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const cur = open !== null ? items[open] : null;

  return (
    <section id="rack" className="relative overflow-hidden bg-white px-6 py-24 md:px-14">
      <div className={`text-center transition duration-700 ${cur ? "opacity-30 blur-sm" : ""}`}>
        <div className="flex justify-center">
          <Eyebrow>The Collection</Eyebrow>
        </div>
        <h2 className="mt-3 font-display text-6xl uppercase md:text-8xl">
          Every silk, <span className="text-gradient-silk">on the rail.</span>
        </h2>
      </div>

      <div className={`mt-8 flex flex-wrap justify-center gap-2.5 transition duration-700 ${cur ? "opacity-30 blur-sm" : ""}`}>
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`relative flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${cat === c ? "border-maroon text-ivory" : "border-black/10 hover:border-maroon/50"}`}
          >
            {cat === c && <motion.span layoutId="rack-chip" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{c}</span>
            <span className={`relative grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] ${cat === c ? "bg-ivory text-maroon" : "bg-gold/15 text-maroon"}`}>{count(c)}</span>
          </button>
        ))}
      </div>

      {/* the rail */}
      <div className={`relative mx-auto mt-14 max-w-6xl transition duration-700 ${cur ? "scale-95 blur-md" : ""}`}>
        <div className="relative w-full" style={{ aspectRatio: `${VW} / ${VH}` }}>
          {/* chrome rod */}
          <div className="absolute -left-2 -right-2 top-[0.4%] h-[7px] rounded-full bg-gradient-to-b from-white via-[#b9bcc2] to-[#6f737a] shadow-[0_3px_6px_rgba(0,0,0,.25)]" />
          <span className="absolute -left-3 top-[-0.6%] h-4 w-4 rounded-full bg-gradient-to-br from-white to-[#8b8f96] shadow" />
          <span className="absolute -right-3 top-[-0.6%] h-4 w-4 rounded-full bg-gradient-to-br from-white to-[#8b8f96] shadow" />

          {items.map((it, k) => {
            const on = visible.includes(it);
            const isBlouse = !!it.image;
            return (
              <motion.button
                key={it.id}
                className="absolute top-[1%] origin-top"
                style={{
                  left: `${(it.x0 / VW) * 100}%`,
                  width: `${((it.x1 - it.x0) / VW) * 100}%`,
                  height: isBlouse ? "56%" : `${(SRC_H / VH) * 100}%`,
                  zIndex: hover?.id === it.id ? 40 : k,
                }}
                initial={false}
                animate={on ? { x: 0, opacity: 1, rotate: 0 } : { x: k < items.length / 2 ? -160 : 160, opacity: 0, rotate: k < items.length / 2 ? -8 : 8 }}
                whileHover={on ? { y: 14, scale: 1.06 } : undefined}
                transition={{ type: "spring", stiffness: 140, damping: 16 }}
                onHoverStart={() => on && setHover(it)}
                onHoverEnd={() => setHover(null)}
                onClick={() => {
                  if (!on) return;
                  setOpen(k);
                  setSide("front");
                  setSize(null);
                }}
                aria-label={`${it.name}, ${inr(it.price)}`}
                tabIndex={on ? 0 : -1}
              >
                <Slice it={it} />
              </motion.button>
            );
          })}
        </div>
        <div className="mt-4 h-6 text-center text-xs uppercase tracking-[0.3em] text-black/60">
          <AnimatePresence mode="wait">
            {hover && (
              <motion.p key={hover.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {hover.name} · {(hover as { occasion?: string }).occasion ? `For ${(hover as { occasion?: string }).occasion} · ` : ""}{inr(hover.price)}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-between text-[10px] uppercase tracking-[0.3em] text-black/40">
          <span>Explore the collection · {visible.length} pieces</span>
          <span>Tap a hanger to lift it off the rail</span>
        </div>
      </div>

      {/* rack detail — PROMPTS §6 */}
      <AnimatePresence>
        {cur && (
          <motion.div className="absolute inset-0 z-20 grid place-items-center bg-white/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button onClick={() => setOpen(null)} className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-black/70 hover:text-maroon md:right-14">
              Close ✕
            </button>
            <button onClick={() => step(-1)} aria-label="Previous piece" className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-black/20 bg-white transition hover:bg-ink hover:text-white md:left-14">
              <Arrow className="h-4 w-4 rotate-180" />
            </button>
            <button onClick={() => step(1)} aria-label="Next piece" className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-black/20 bg-white transition hover:bg-ink hover:text-white md:right-14">
              <Arrow />
            </button>

            <div className="flex flex-col items-center">
              <motion.div
                key={cur.id}
                initial={{ y: -120, scale: 0.6, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1, rotateY: side === "back" ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="relative h-[46vh] max-h-[440px]"
                style={{ aspectRatio: cur.image ? "1 / 1" : `${cur.x1 - cur.x0} / ${SRC_H}` }}
              >
                {cur.detail ? (
                  <Image src={cur.detail} alt={cur.name} fill sizes="420px" className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,.25)]" />
                ) : (
                  <div className="absolute inset-0 drop-shadow-[0_30px_30px_rgba(0,0,0,.25)]">
                    <Slice it={cur} big />
                  </div>
                )}
              </motion.div>
              <h3 className="mt-6 text-sm font-bold uppercase tracking-[0.25em]">{cur.name}</h3>
              <p className="text-sm text-black/55">{inr(cur.price)}.00</p>
              <Occasion value={(cur as { occasion?: string }).occasion} className="mt-2" />
              <div className="mt-3 flex rounded-full border border-black/15 p-0.5 text-[11px] font-semibold tracking-[0.2em]">
                {(["front", "back"] as const).map((s) => (
                  <button key={s} onClick={() => setSide(s)} className={`rounded-full px-4 py-1.5 uppercase transition ${side === s ? "bg-ink text-white" : "text-black/50"}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                {["34", "36", "38", "40", "42"].map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`h-9 w-9 rounded-full border text-xs transition ${size === s ? "border-maroon bg-maroon text-white" : "border-black/20 hover:border-ink"}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <button
                  disabled={!size}
                  onClick={() => size && add({ id: cur.id + size, name: `${cur.name} · ${size}`, price: cur.price, image: cur.detail ?? `/images/rack-${cur.id.replace("rk", "")}.png` })}
                  className="w-56 rounded-full bg-maroon py-3 text-xs font-semibold uppercase tracking-[0.25em] text-ivory transition hover:bg-maroon-deep disabled:bg-black/15 disabled:text-white"
                >
                  {size ? "Add to bag" : "Select a size"}
                </button>
                <Heart id={cur.id} className="h-11 w-11 border border-black/10" />
              </div>
              <a href={"#visit"} onClick={() => setOpen(null)} className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] underline underline-offset-4">
                See availability in store
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
