"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { moods } from "@/lib/data";
import { Eyebrow } from "./ui";

/** Video 0:07–0:09 + PROMPTS §2 — six moods in gold temple-arch windows that lift and glow on hover. */
export default function SixMoods() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.from(".mood", {
        y: 120,
        opacity: 0,
        rotateX: -25,
        transformOrigin: "50% 100%",
        stagger: 0.09,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".mood-row", start: "top 85%" },
      });
      gsap.from(".mood-title > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative bg-white px-6 py-24 md:px-14 md:py-32">
      <div className="mood-title flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>The Missamma Archive</Eyebrow>
          <h2 className="mt-4 flex flex-wrap items-baseline gap-x-5 font-display text-6xl uppercase leading-none md:text-8xl">
            Six Moods.
            <span className="font-script text-5xl normal-case text-gradient-silk md:text-7xl">Timeless Drapes</span>
          </h2>
        </div>
        <p className="max-w-xs text-right text-sm leading-relaxed text-black/55 md:text-base">
          Woven by hand, worn for a lifetime. Six silk stories, from quiet mornings to festive evenings.
        </p>
      </div>

      <div className="mood-row mt-16 grid grid-cols-2 gap-x-6 gap-y-12 [perspective:1200px] sm:grid-cols-3 lg:grid-cols-6">
        {moods.map((m) => (
          <a key={m.name} href="#arrivals" className="mood group flex flex-col items-center">
            {/* finial */}
            <svg viewBox="0 0 20 30" className="mb-1 h-6 w-4 text-gold transition duration-500 group-hover:-translate-y-3">
              <circle cx="10" cy="5" r="3.5" fill="currentColor" />
              <path d="M10 9v14M5 23h10M7 27h6" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="relative aspect-[3/4.4] w-full transition duration-500 ease-silk group-hover:-translate-y-3 group-hover:drop-shadow-[0_24px_30px_rgba(201,162,74,.55)]">
              {/* gold frame = slightly larger arch behind photo */}
              <div className="absolute -inset-[5px] bg-gradient-to-b from-gold-soft via-gold to-[#8a6420]" style={{ clipPath: "url(#gopuram)" }} />
              <div className="absolute inset-0 overflow-hidden bg-ivory" style={{ clipPath: "url(#gopuram)" }}>
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(min-width:1024px) 16vw, 45vw"
                  className="object-cover transition duration-[1.2s] ease-silk group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                {/* shine sweep */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-1000 group-hover:translate-x-full" />
              </div>
            </div>
            <p className="mt-5 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-ink transition group-hover:text-maroon">
              {m.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
