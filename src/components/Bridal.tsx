"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { bridal, inr } from "@/lib/data";
import { useCart } from "./Providers";
import { Arrow, Heart, Occasion } from "./ui";

function Wave({ flip = false, color = "#240509" }: { flip?: boolean; color?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block h-[60px] w-full md:h-[90px] ${flip ? "rotate-180" : ""}`} aria-hidden>
      <path fill={color} d="M0 50 C 160 10 300 90 480 52 S 800 0 980 40 S 1300 95 1440 40 L1440 90 L0 90 Z" />
    </svg>
  );
}

/** Video 0:16–0:20 (dark wavy band, hero bride left) + PROMPTS §9 (arch cards on a curved carousel). */
export default function Bridal() {
  const { add } = useCart();
  const root = useRef<HTMLElement>(null);
  const [pos, setPos] = useState(0);
  const [hold, setHold] = useState(false);
  const n = bridal.length;
  const idx = ((pos % n) + n) % n;
  const cur = bridal[idx];

  useEffect(() => {
    if (hold) return;
    const t = setInterval(() => setPos((p) => p + 1), 3800);
    return () => clearInterval(t);
  }, [hold]);

  useGSAP(
    () => {
      gsap.from(".bridal-feature", {
        clipPath: "inset(100% 0 0 0 round 24px)",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.to(".bridal-feature img", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="bridal" ref={root} className="relative">
      <Wave color="#240509" />
      <div className="relative -my-px overflow-hidden bg-wine px-6 py-16 text-ivory md:px-14" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(110,15,31,.7),transparent_60%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(260px,360px)_1fr] lg:items-center">
          <a href="#bridal" className="bridal-feature group relative block aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/10] lg:aspect-[3/4]" style={{ clipPath: "inset(0% 0 0 0 round 24px)" }}>
            <Image src="/images/br-feature.jpg" alt="Bridal collection" fill sizes="(min-width: 1024px) 360px, 100vw" className="scale-110 object-cover transition duration-[1.4s] group-hover:scale-[1.18]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
            <p className="absolute bottom-6 left-6 font-serif text-3xl leading-tight">
              View the
              <br />
              collection <span className="inline-block transition group-hover:translate-x-2">→</span>
            </p>
          </a>

          <div>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold-soft">
              <span className="h-px w-8 bg-gold" />
              For the muhurtham and every vow after
            </p>
            <h2 className="mt-3 font-serif text-5xl md:text-7xl">
              The Bridal <span className="text-gradient-gold">Collection</span>
            </h2>

            {/* curved arch carousel */}
            <div className="relative mt-10 h-[380px] [perspective:1400px] md:h-[440px]">
              <AnimatePresence initial={false}>
                {[-3, -2, -1, 0, 1, 2, 3].map((o) => {
                  const p = pos + o;
                  const b = bridal[((p % n) + n) % n];
                  const a = Math.abs(o);
                  return (
                    <motion.button
                      key={p}
                      onClick={() => o !== 0 && setPos(pos + o)}
                      className="absolute left-1/2 top-0 h-[300px] w-[190px] md:h-[360px] md:w-[230px]"
                      initial={{ opacity: 0, x: `calc(-50% + ${Math.sign(o) * 4 * 70}%)` }}
                      animate={{
                        x: `calc(-50% + ${o * 72}%)`,
                        y: a * a * 9,
                        rotateY: o * -16,
                        rotateZ: o * 4,
                        scale: 1 - a * 0.1,
                        opacity: a === 3 ? 0 : 1 - a * 0.22,
                        zIndex: 10 - a,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 90, damping: 18 }}
                    >
                      <span className={`arch-round absolute inset-0 overflow-hidden bg-maroon-deep ${o === 0 ? "ring-2 ring-gold shadow-[0_0_60px_-10px_rgba(231,200,115,.6)]" : ""}`}>
                        <Image src={b.image} alt={b.name} fill sizes="230px" className="object-cover" />
                        {o !== 0 && <span className="absolute inset-0 bg-wine/30" />}
                      </span>
                      {b.tag && (
                        <span className="absolute right-3 top-16 rounded bg-maroon px-2 py-0.5 text-[10px] font-bold text-ivory shadow">{b.tag}</span>
                      )}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="-mt-6 text-center">
              <AnimatePresence mode="wait">
                <motion.div key={cur.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                  <h3 className="font-serif text-3xl md:text-4xl">{cur.name}</h3>
                  <p className="text-sm text-ivory/60">{cur.weave}</p>
                  <Occasion value={cur.occasion} dark className="mt-1" />
                  <p className="mt-1 text-xl font-semibold text-gold-soft">
                    {inr(cur.price)}
                    {cur.mrp && <span className="ml-2 text-sm font-normal text-ivory/40 line-through">{inr(cur.mrp)}</span>}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-5 flex items-center justify-center gap-3">
                <button onClick={() => setPos(pos - 1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition hover:border-gold hover:text-gold">
                  <Arrow className="h-4 w-4 rotate-180" />
                </button>
                <button
                  onClick={() => add({ id: cur.id, name: cur.name, price: cur.price, image: cur.image })}
                  className="rounded-full bg-gradient-to-b from-gold-soft to-gold px-10 py-3.5 text-sm font-semibold text-maroon-deep shadow-[0_10px_30px_-10px_rgba(231,200,115,.8)] transition hover:brightness-110"
                >
                  Add to cart
                </button>
                <Heart id={cur.id} className="h-12 w-12" />
                <button onClick={() => setPos(pos + 1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition hover:border-gold hover:text-gold">
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Wave flip color="#240509" />
    </section>
  );
}
