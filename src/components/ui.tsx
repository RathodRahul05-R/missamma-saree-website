"use client";

import { motion } from "motion/react";
import { useCart } from "./Providers";

export function Heart({ id, className = "" }: { id: string; className?: string }) {
  const { wishlist, toggleWish } = useCart();
  const on = wishlist.has(id);
  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.stopPropagation();
        toggleWish(id);
      }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur transition hover:scale-110 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill={on ? "#9b1b30" : "none"} stroke="#6e0f1f" strokeWidth="2">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.4 1.1 5.3 3 1.9-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
      </svg>
    </motion.button>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] ${light ? "text-gold-soft" : "text-black/60"}`}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="text-[11px] tracking-wider text-gold">
      {"★★★★★".slice(0, Math.round(value))}
      <span className="ml-1 text-black/40">{value.toFixed(1)}</span>
    </span>
  );
}

/** temple-arch (gopuram) clip path, objectBoundingBox units */
export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <clipPath id="gopuram" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.33 L0.06,0.31 L0.06,0.27 C0.2,0.24 0.36,0.16 0.44,0.06 C0.47,0.03 0.49,0.01 0.5,0 C0.51,0.01 0.53,0.03 0.56,0.06 C0.64,0.16 0.8,0.24 0.94,0.27 L0.94,0.31 L1,0.33 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Which function a saree is for — shown on every saree card. */
export function Occasion({ value, dark = false, className = "" }: { value?: string; dark?: boolean; className?: string }) {
  if (!value) return null;
  return (
    <span
      className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
        dark ? "bg-gold/20 text-gold-soft" : "bg-gold/15 text-maroon"
      } ${className}`}
    >
      <span aria-hidden>✦</span> For {value}
    </span>
  );
}
