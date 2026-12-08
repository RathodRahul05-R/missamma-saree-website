"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useCart } from "./Providers";

const links = [
  ["Home", "#top"],
  ["Sarees", "#arrivals"],
  ["Try the Look", "#look"],
  ["Bridal", "#bridal"],
  ["The Rack", "#rack"],
  ["Stories", "#motion"],
] as const;

export default function Navbar() {
  const { lines, wishlist, openBag } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menu, setMenu] = useState(false);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    // the bar stays pinned at the top on every screen size — it never hides on scroll
    const on = () => {
      setScrolled(window.scrollY > 60);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      data-chrome
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* announcement bar — video 0:02 */}
      <motion.div
        animate={{ height: scrolled ? 0 : 32, opacity: scrolled ? 0 : 1 }}
        className="overflow-hidden bg-maroon-deep text-[10px] uppercase tracking-[0.28em] text-ivory/90"
      >
        <div className="flex h-8 items-center justify-center gap-4 md:gap-8">
          <span className="hidden sm:inline">✦ New Drop</span>
          <span className="rounded-full bg-saffron px-3 py-0.5 font-semibold text-maroon-deep">Up to 40% off</span>
          <span className="hidden sm:inline">Free shipping all over India ✦</span>
          <span className="sm:hidden">Free shipping ✦</span>
        </div>
      </motion.div>

      <div className={`mx-auto transition-all duration-500 ${scrolled ? "mt-3 max-w-6xl px-3" : "max-w-none px-0"}`}>
        <nav
          className={`flex items-center justify-between gap-4 transition-all duration-500 ${
            scrolled
              ? "rounded-full border border-gold/40 bg-maroon-deep/75 px-4 py-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,.5)] backdrop-blur-xl"
              : "border-b border-white/10 bg-gradient-to-b from-black/45 to-transparent px-6 py-4 md:px-10"
          }`}
        >
          <a href="#top" className="group leading-none text-ivory">
            {/* the store's peacock logo, on every screen size */}
            <Image src="/images/logo-missamma.png" alt="Missamma" width={184} height={156} priority className="h-11 w-auto transition group-hover:scale-105 md:h-12" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(([l, h]) => (
              <li key={l}>
                <a
                  href={h}
                  onClick={() => setActive(l)}
                  className="relative block rounded-full px-4 py-2 text-[13px] text-ivory/85 transition hover:text-white"
                >
                  {active === l && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-b from-gold-soft to-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className={`relative ${active === l ? "font-medium text-maroon-deep" : ""}`}>{l}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <IconBtn label="Wishlist" badge={wishlist.size}>
              <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.4 1.1 5.3 3 1.9-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
            </IconBtn>
            <IconBtn label="Bag" badge={count} onClick={openBag}>
              <path d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 016 0v2" />
            </IconBtn>
            <a
              href="#visit"
              className="group ml-1 hidden items-center gap-2 rounded-full border border-gold/60 bg-maroon py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-ivory transition hover:bg-maroon-deep md:flex"
            >
              Visit the Store
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ivory text-maroon transition group-hover:rotate-[-45deg]">→</span>
            </a>
            <button className="hidden h-9 w-9 place-items-center text-ivory md:grid lg:hidden" onClick={() => setMenu((m) => !m)} aria-label="Menu">
              <span className="space-y-1.5">
                <span className={`block h-px w-5 bg-current transition ${menu ? "translate-y-[3.5px] rotate-45" : ""}`} />
                <span className={`block h-px w-5 bg-current transition ${menu ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menu && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-3 mt-2 hidden rounded-3xl bg-maroon-deep/95 p-4 text-ivory backdrop-blur md:block lg:hidden"
            >
              {links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} onClick={() => setMenu(false)} className="block px-3 py-2.5 font-serif text-xl">
                    {l}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function IconBtn({ children, label, badge = 0, onClick }: { children: React.ReactNode; label: string; badge?: number; onClick?: () => void }) {
  return (
    <button onClick={onClick} aria-label={label} className="relative grid h-9 w-9 place-items-center rounded-full border border-white/25 text-ivory transition hover:border-gold hover:text-gold-soft">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        {children}
      </svg>
      <AnimatePresence>
        {badge > 0 && (
          <motion.span
            key={badge}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-saffron px-1 text-[9px] font-bold text-maroon-deep"
          >
            {badge}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
