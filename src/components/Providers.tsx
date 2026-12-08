"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { inr, whatsappOrderLink } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

type Line = { id: string; name: string; price: number; image?: string; qty: number };
type Ctx = {
  lines: Line[];
  wishlist: Set<string>;
  add: (item: Omit<Line, "qty">) => void;
  toggleWish: (id: string) => void;
  openBag: () => void;
};
const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside Providers");
  return c;
};

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [wishlist, setWish] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ key: number; text: string; image?: string } | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [buyer, setBuyer] = useState({ name: "", phone: "", address: "" });
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Keep every ScrollTrigger in page order and re-measure when the layout settles
  // (images, fonts, the 3D ring, orientation changes). Without this a pin further
  // down the page can be measured before the hero film's pin is added above it.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    let lastH = 0;
    let lastW = window.innerWidth;
    const refresh = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 200);
    };
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      refresh();
    });
    ro.observe(document.body);
    // phones: the URL bar showing/hiding changes the height only — ignore that, react to real width changes
    const onResize = () => {
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth;
        refresh();
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", refresh);
    document.fonts?.ready.then(refresh);
    refresh();
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", refresh);
    };
  }, []);

  const add = useCallback((item: Omit<Line, "qty">) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.id === item.id);
      return hit ? ls.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { ...item, qty: 1 }];
    });
    setToast({ key: Date.now(), text: item.name, image: item.image });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const setQty = useCallback((id: string, d: number) => {
    setLines((ls) => ls.flatMap((l) => (l.id !== id ? [l] : l.qty + d <= 0 ? [] : [{ ...l, qty: l.qty + d }])));
  }, []);

  const toggleWish = useCallback((id: string) => {
    setWish((w) => {
      const n = new Set(w);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);

  const value = useMemo(
    () => ({ lines, wishlist, add, toggleWish, openBag: () => setBagOpen(true) }),
    [lines, wishlist, add, toggleWish]
  );
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  return (
    <CartCtx.Provider value={value}>
      {children}

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="fixed bottom-24 left-1/2 z-[90] md:bottom-6 flex -translate-x-1/2 items-center gap-3 rounded-full border border-gold/40 bg-wine/95 py-2 pl-2 pr-5 text-sm text-ivory shadow-2xl backdrop-blur"
          >
            {toast.image && (
              <span className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={toast.image} alt="" fill sizes="40px" className="object-cover" />
              </span>
            )}
            <span>
              <span className="text-gold-soft">Added to bag · </span>
              {toast.text}
            </span>
            <button onClick={() => setBagOpen(true)} className="ml-2 underline decoration-gold underline-offset-4">
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bagOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[95] bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBagOpen(false)}
            />
            <motion.aside
              data-lenis-prevent
              className="fixed right-0 top-0 z-[96] flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
                <h3 className="font-serif text-2xl">Your Bag</h3>
                <button onClick={() => setBagOpen(false)} className="text-xs tracking-[0.25em]">CLOSE ✕</button>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                {lines.length === 0 && <p className="text-sm text-black/50">Your bag is empty — go find your drape.</p>}
                {lines.map((l) => (
                  <div key={l.id} className="flex items-center gap-4">
                    <div className="relative h-20 w-16 overflow-hidden rounded-lg bg-white">
                      {l.image && <Image src={l.image} alt={l.name} fill sizes="64px" className="object-cover" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-serif text-lg leading-tight">{l.name}</p>
                      <p className="text-xs text-black/50">{inr(l.price)} each</p>
                      <div className="mt-1.5 flex items-center gap-2 text-sm">
                        <button aria-label={`Remove one ${l.name}`} onClick={() => setQty(l.id, -1)} className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:border-maroon">−</button>
                        <span className="w-5 text-center tabular-nums">{l.qty}</span>
                        <button aria-label={`Add one ${l.name}`} onClick={() => setQty(l.id, 1)} className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:border-maroon">+</button>
                      </div>
                    </div>
                    <p className="text-sm font-medium">{inr(l.price * l.qty)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-black/10 px-6 py-5">
                <div className="mb-4 flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span className="font-semibold">{inr(total)}</span>
                </div>
                {lines.length > 0 && (
                  <div className="mb-4 space-y-2">
                    <p className="text-[11px] tracking-[0.2em] text-black/50">YOUR DETAILS (OPTIONAL)</p>
                    {([
                      ["name", "Your name", "text", "name"],
                      ["phone", "Phone number", "tel", "tel"],
                      ["address", "Delivery address / area", "text", "street-address"],
                    ] as const).map(([k, ph, type, ac]) => (
                      <input
                        key={k}
                        type={type}
                        autoComplete={ac}
                        placeholder={ph}
                        value={buyer[k]}
                        onChange={(e) => setBuyer((b) => ({ ...b, [k]: e.target.value }))}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
                      />
                    ))}
                  </div>
                )}
                <a
                  href={lines.length ? whatsappOrderLink(lines, buyer) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!lines.length}
                  className={`flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-medium tracking-wide text-white transition ${
                    lines.length ? "bg-[#1fa855] hover:bg-[#178a45]" : "pointer-events-none bg-black/20"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.8a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.2-.6-.4M12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8m8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12a11.7 11.7 0 0 0-3.4-8.4"/></svg>
                  Checkout on WhatsApp
                </a>
                <p className="mt-2 text-center text-[11px] text-black/45">Your order opens in WhatsApp to +91 77990 80808 with every item and the total.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </CartCtx.Provider>
  );
}
