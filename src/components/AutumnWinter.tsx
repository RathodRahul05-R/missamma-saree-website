"use client";

import Image from "next/image";
import { motion } from "motion/react";

const looks = [
  { image: "/images/aw-bandhej.jpg", name: "Bandhej Reds" },
  { image: "/images/aw-haldi.jpg", name: "Haldi Yellows" },
  { image: "/images/aw-mehendi.jpg", name: "Mehendi Greens" },
];

/** Video 0:24 — "Autumn–Winter 2026" season spotlight with three arch-topped frames. */
export default function AutumnWinter() {
  return (
    <section className="bg-white px-6 py-24 md:px-14">
      <div className="grid items-end gap-10 lg:grid-cols-[0.9fr_2fr_0.9fr]">
        <div>
          <span className="rounded-full border border-gold/50 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-maroon">Season spotlight</span>
          <h2 className="mt-5 font-serif text-6xl leading-[0.95] md:text-7xl">
            Autumn–<br />Winter <span className="text-gradient-gold">2026</span>
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {looks.map((l, i) => (
            <motion.a
              key={l.name}
              href="#arrivals"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative block"
            >
              <div className="arch-round relative aspect-[3/4] overflow-hidden shadow-[0_25px_40px_-25px_rgba(0,0,0,.6)]">
                <Image src={l.image} alt={l.name} fill sizes="25vw" className="object-cover transition duration-[1.2s] ease-silk group-hover:scale-110" />
              </div>
              <p className="mt-3 text-center text-[11px] uppercase tracking-[0.3em] text-black/60 transition group-hover:text-maroon">{l.name}</p>
            </motion.a>
          ))}
        </div>
        <div className="text-sm text-black/55">
          <p>Deep festive tones and lighter silks for the wedding season — bandhej reds, haldi yellows and mehendi greens, picked in Hyderabad this month.</p>
          <a href="#arrivals" className="mt-5 inline-block rounded-full border border-ink px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-white">
            Explore the season →
          </a>
        </div>
      </div>
    </section>
  );
}
