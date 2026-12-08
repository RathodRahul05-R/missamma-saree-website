"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { signatures } from "@/lib/data";
import { useCart } from "./Providers";
import { Eyebrow } from "./ui";

const SignatureRing = dynamic(() => import("./SignatureRing"), { ssr: false });
const ring = [...signatures, ...signatures];

/** Video 0:09–0:13 — "Woven to Be Remembered": cards on the inside of a slowly spinning 3D cylinder (R3F). */
export default function Signatures() {
  const { add } = useCart();
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.from(".sig-canvas", {
        clipPath: "inset(30% 20% 30% 20% round 40px)",
        opacity: 0.2,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ".sig-canvas", start: "top 85%" },
      });
    },
    { scope: root }
  );
  return (
    <section ref={root} className="relative overflow-hidden bg-white pb-16 pt-4">
      <div className="flex flex-col justify-between gap-4 px-6 md:flex-row md:items-end md:px-14">
        <div>
          <Eyebrow>The Missamma Signatures</Eyebrow>
          <h2 className="mt-3 font-serif text-5xl md:text-7xl">
            Woven to Be <span className="font-script text-gradient-gold text-6xl md:text-8xl">Remembered</span>
          </h2>
        </div>
        <a href="#arrivals" className="text-xs uppercase tracking-[0.3em] text-black/60 underline-offset-8 hover:text-maroon hover:underline">
          Explore the edit →
        </a>
      </div>
      <div className="sig-canvas relative mt-6 h-[440px] cursor-grab active:cursor-grabbing md:h-[560px]" style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}>
        <SignatureRing items={ring} onPick={(p) => add({ id: p.id, name: p.name, price: p.price, image: p.image })} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </div>
      <p className="text-center text-[11px] uppercase tracking-[0.3em] text-black/40">Drag to spin · tap a silk to add it</p>
    </section>
  );
}
