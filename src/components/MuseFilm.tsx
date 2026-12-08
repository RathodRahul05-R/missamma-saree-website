"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { filmColumns, motionScenes } from "@/lib/data";
import { Arrow, Eyebrow } from "./ui";

function Column({ imgs, reverse }: { imgs: string[]; reverse?: boolean }) {
  return (
    <div className="mask-fade-y hidden h-[640px] w-[230px] shrink-0 overflow-hidden lg:block">
      <div className={`marquee-y ${reverse ? "reverse" : ""}`} style={{ "--dur": "36s" } as React.CSSProperties}>
        {[...imgs, ...imgs].map((src, i) => (
          <div key={i} className="group relative mb-5 aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
            <Image src={src} alt="" fill sizes="230px" className="object-cover transition duration-700 group-hover:scale-110" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** PROMPTS §7 — "Feel the drape": gold-framed film between two photo columns scrolling in opposite directions. */
export default function MuseFilm() {
  const [i, setI] = useState(0);
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % motionScenes.length), 4200);
    return () => clearInterval(t);
  }, []);
  const s = motionScenes[i];

  return (
    <section id="film" className="relative overflow-hidden bg-white px-6 py-24 md:px-14">
      <div className="flex items-center justify-center gap-10">
        <Column imgs={filmColumns.left} />
        <div className="flex max-w-3xl flex-1 flex-col items-center">
          <Eyebrow>The Muse Film</Eyebrow>
          <h2 className="mt-3 text-center font-display text-6xl uppercase md:text-8xl">
            Feel the <span className="text-gradient-silk">drape</span>
          </h2>
          <div className="relative mt-10 w-full p-4">
            {/* corner brackets */}
            {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((c) => (
              <span key={c} className={`absolute h-8 w-8 border-gold ${c}`} />
            ))}
            <div className="relative aspect-video overflow-hidden rounded-xl border border-gold/50 bg-wine shadow-[0_30px_60px_-30px_rgba(110,15,31,.6)]">
              <AnimatePresence>
                <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
                  <Image src={s.image} alt={s.title} fill sizes="768px" className="kenburns object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
              <p className="absolute bottom-5 left-6 font-serif text-2xl italic text-ivory">{s.title}</p>
              <button
                onClick={() => setSound((v) => !v)}
                className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-ivory backdrop-blur transition hover:bg-black/60"
              >
                <span className="flex h-3 items-end gap-[2px]">
                  {[0, 1, 2].map((b) => (
                    <motion.span key={b} className="w-[2px] bg-gold" animate={{ height: sound ? ["30%", "100%", "50%"] : "30%" }} transition={{ repeat: Infinity, duration: 0.6, delay: b * 0.15 }} />
                  ))}
                </span>
                Sound {sound ? "on" : "off"}
              </button>
              <div className="absolute inset-x-0 top-0 flex gap-1 p-3">
                {motionScenes.map((_, k) => (
                  <span key={k} className="h-[2px] flex-1 overflow-hidden rounded bg-white/30">
                    {k === i && <motion.span key={i} className="block h-full bg-gold" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 4.2, ease: "linear" }} />}
                    {k < i && <span className="block h-full bg-white/80" />}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <a href="#arrivals" className="group mt-10 flex items-center gap-3 rounded-full bg-maroon py-2 pl-7 pr-2 font-medium text-ivory shadow-[0_15px_35px_-12px_rgba(201,162,74,.8)] transition hover:bg-maroon-deep">
            Purchase the Collection
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-maroon transition group-hover:-rotate-45">
              <Arrow />
            </span>
          </a>
        </div>
        <Column imgs={filmColumns.right} reverse />
      </div>
    </section>
  );
}
