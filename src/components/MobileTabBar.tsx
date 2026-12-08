"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Lenis from "lenis";

/** Mobile-only bottom tab bar: icon above label, jumps to each part of the page. */
const tabs = [
  {
    label: "Home",
    href: "#top",
    icon: <path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9M10 20v-6h4v6" />,
  },
  {
    label: "Sarees",
    href: "#arrivals",
    // a draped saree: pleats + pallu over the shoulder
    icon: (
      <>
        <path d="M9 3c-1.8 2.6-2.6 5.6-2.6 9.2L5 21h14l-1.4-8.8C17.6 8.4 16 5 13 3" />
        <path d="M9 3c1.6 2.4 4.4 4 8.2 4.6M10 21l.8-7M14 21l-.8-7" />
      </>
    ),
  },
  {
    label: "Try Look",
    href: "#look",
    // mirror with sparkle
    icon: (
      <>
        <rect x="6" y="2.5" width="12" height="15" rx="6" />
        <path d="M12 17.5V21M8.5 21h7M10 7.5c.6-.9 1.4-1.4 2.4-1.6" />
        <path d="M19.5 3.5v3M18 5h3" />
      </>
    ),
  },
  {
    label: "Bridal",
    href: "#bridal",
    // ring with a stone
    icon: (
      <>
        <circle cx="12" cy="14.5" r="6.5" />
        <path d="M9.5 4.5 12 2l2.5 2.5L12 8z" />
      </>
    ),
  },
  {
    label: "Stories",
    href: "#motion",
    // play inside a frame
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="15" rx="3.5" />
        <path d="M10.2 9v6l5-3z" />
      </>
    ),
  },
] as const;

export default function MobileTabBar() {
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const ids = tabs.map((t) => t.href.slice(1));
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // the section order on the page differs from the tab order, so pick the
        // tab whose section top is the last one above the middle of the screen
        const line = window.innerHeight * 0.45;
        let best = "#top";
        let bestTop = -Infinity;
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= line && top > bestTop) {
            bestTop = top;
            best = "#" + id;
          }
        }
        setActive(best);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    setActive(href);
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(href === "#top" ? 0 : (el as HTMLElement), { duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-chrome
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_-12px_rgba(0,0,0,.35)] backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
        {tabs.map((t) => {
          const on = active === t.href;
          return (
            <li key={t.label}>
              <a
                href={t.href}
                onClick={(e) => go(e, t.href)}
                aria-current={on ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                  on ? "text-maroon" : "text-neutral-700"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-dot"
                    className="absolute top-0 h-[3px] w-8 rounded-b-full bg-maroon"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {t.icon}
                </svg>
                <span className="leading-none">{t.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
