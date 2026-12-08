"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { attention, edits } from "@/lib/data";
import { Eyebrow } from "./ui";

/** Video 0:31–0:34 — "Edits for every occasion" cards + "Worth your attention" expanding B&W panels. */
export default function Edits() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      gsap.from(".edit-card", {
        y: 100,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".edit-grid", start: "top 85%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-white px-6 py-24 md:px-14">
      <Eyebrow>Curated by the store</Eyebrow>
      <h2 className="mt-3 flex flex-wrap items-baseline gap-x-4 font-display text-6xl uppercase md:text-8xl">
        Edits for <span className="font-script text-5xl normal-case text-gradient-gold md:text-7xl">every occasion</span>
      </h2>

      <div className="edit-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {edits.map((e) => (
          <a key={e.name} href="#arrivals" className="edit-card group relative block aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={e.image} alt={e.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-[1.3s] ease-silk group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition group-hover:from-maroon-deep/90" />
            <div className="absolute inset-x-5 bottom-5 text-ivory">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft opacity-0 transition duration-500 group-hover:opacity-100">{e.note}</p>
              <h3 className="mt-1 font-serif text-3xl">{e.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em]">
                Explore now <span className="inline-block transition group-hover:translate-x-2">→</span>
              </p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-24 flex items-end justify-between">
        <div>
          <Eyebrow>Currently trending</Eyebrow>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">Worth your attention</h2>
        </div>
        <a href="#arrivals" className="text-xs uppercase tracking-[0.3em] text-black/55 hover:text-maroon">Shop all →</a>
      </div>
      <div className="mt-10 flex h-[460px] gap-3">
        {attention.map((a, k) => (
          <motion.button
            key={a.title}
            layout
            onMouseEnter={() => setOpen(k)}
            onFocus={() => setOpen(k)}
            onClick={() => setOpen(k)}
            animate={{ flex: open === k ? 5 : 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
            className="relative min-w-0 overflow-hidden rounded-2xl"
          >
            <Image
              src={a.image}
              alt={a.title}
              fill
              sizes="60vw"
              className={`object-cover transition duration-700 ${open === k ? "scale-100 grayscale-0" : "scale-110 grayscale"}`}
            />
            <div className={`absolute inset-0 transition duration-700 ${open === k ? "bg-gradient-to-t from-black/70 via-transparent" : "bg-black/30"}`} />
            {open === k ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="absolute bottom-6 left-6 text-left text-ivory">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft">{a.sub}</p>
                <h3 className="font-display text-5xl uppercase md:text-7xl">{a.title}</h3>
              </motion.div>
            ) : (
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 -rotate-180 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.3em] text-ivory [writing-mode:vertical-rl]">
                {a.title}
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
