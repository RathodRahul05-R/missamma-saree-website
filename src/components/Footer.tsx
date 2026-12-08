"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { site } from "@/lib/data";

const cols = {
  Shop: ["New arrivals", "Silk sarees", "Bridal edit", "Best sellers", "Blouses"],
  Explore: ["Our story", "Craftsmanship", "Lookbooks", "Draping videos"],
  Support: ["Contact us", "Shipping & delivery", "Returns & exchanges", "FAQs"],
};
const band = ["/images/br-kalyani.jpg", "/images/ed-atelier.jpg", "/images/at-courtyard.jpg", "/images/br-rohini.jpg", "/images/at-golden.jpg"];

/** Video 0:41–0:42 — footer: wordmark, link columns, newsletter, and a photo band with a flowing silk ribbon. */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <footer id="visit" className="relative overflow-hidden bg-white pb-16 md:pb-0">
      <div className="grid gap-10 px-6 pb-14 pt-10 md:grid-cols-[1.2fr_repeat(3,0.7fr)_1.2fr] md:px-14">
        <div>
          <Image src="/images/logo-missamma.png" alt="Missamma" width={184} height={156} className="h-24 w-auto" />
          <p className="mt-1 font-serif text-lg italic text-black/60 underline decoration-gold/60 underline-offset-4">
            Handwoven silks, draped for every celebration.
          </p>
          <div className="mt-6 text-sm text-black/60">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink">Visit the store</p>
            <p className="mt-2">{site.city}</p>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-maroon underline underline-offset-4">
              Get directions →
            </a>
          </div>
        </div>
        {Object.entries(cols).map(([h, ls]) => (
          <div key={h}>
            <h4 className="font-serif text-xl italic text-maroon">{h}</h4>
            <ul className="mt-3 space-y-2 text-sm text-black/60">
              {ls.map((l) => (
                <li key={l}>
                  <a href="#top" className="group relative inline-block">
                    {l}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-maroon transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="font-serif text-xl italic text-maroon">Stay updated</h4>
          <p className="mt-3 text-sm text-black/55">New drops, festive edits and store events — first, in your inbox.</p>
          <form
            className="mt-4 flex items-center gap-2 border-b border-black/20 pb-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setOk(true);
            }}
          >
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Your email address" className="flex-1 bg-transparent text-sm outline-none placeholder:text-black/35" />
            <button className="rounded-full bg-maroon-deep px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-maroon">{ok ? "Subscribed ✓" : "Subscribe"}</button>
          </form>
        </div>
      </div>

      {/* photo band + flowing silk */}
      <div className="relative h-[300px] md:h-[380px]">
        <div className="absolute inset-0 grid grid-cols-5">
          {band.map((b) => (
            <div key={b} className="group relative overflow-hidden">
              <Image src={b} alt="" fill sizes="20vw" className="object-cover transition duration-1000 group-hover:scale-110" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/10 to-black/50" />
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="silk" x1="0" x2="1">
              <stop offset="0" stopColor="#7a0c1c" stopOpacity=".95" />
              <stop offset=".5" stopColor="#d81f35" stopOpacity=".85" />
              <stop offset="1" stopColor="#7a0c1c" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <motion.path
            fill="url(#silk)"
            animate={{
              d: [
                "M0 180 C 240 80 420 260 720 170 S 1200 60 1440 140 L1440 200 C 1200 130 1000 260 720 230 S 240 160 0 240 Z",
                "M0 150 C 260 230 460 90 720 150 S 1180 230 1440 120 L1440 180 C 1180 280 980 140 720 200 S 260 280 0 210 Z",
                "M0 180 C 240 80 420 260 720 170 S 1200 60 1440 140 L1440 200 C 1200 130 1000 260 720 230 S 240 160 0 240 Z",
              ],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ mixBlendMode: "multiply" }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-[11px] text-ivory/90 md:px-14">
          <span>© {new Date().getFullYear()} Missamma Saree House, Hyderabad. All rights reserved.</span>
          <span className="flex gap-3">
            {["IG", "FB", "YT", "WA"].map((s) => (
              <a key={s} href="#visit" className="grid h-8 w-8 place-items-center rounded-full border border-white/40 text-[10px] transition hover:border-gold hover:bg-gold hover:text-maroon-deep">
                {s}
              </a>
            ))}
          </span>
          <span className="flex gap-5">
            <a href="#visit">Terms & Conditions</a>
            <a href="#visit">Privacy Policy</a>
          </span>
        </div>
      </div>

      {/* credit line */}
      <div className="border-t border-black/10 bg-white px-6 py-6 text-center text-base text-black/70 md:text-lg">
        Designed and Developed by{" "}
        <a
          href={`https://wa.me/919392472134?text=${encodeURIComponent(
            "Hi Autofy AI Agency Team! 👋\n\nI came across your amazing work and would love to connect with you. I'm interested in learning more about:\n\n• Your services and expertise\n• How you can help my business grow\n• Pricing and packages"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 inline-block rounded-full bg-gradient-to-b from-gold-soft to-gold px-4 py-1.5 font-bold text-maroon-deep shadow-[0_6px_20px_-8px_rgba(160,110,20,.8)] ring-1 ring-gold/60 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(160,110,20,.9)]"
        >
          Autofy AI Agency
        </a>
      </div>
    </footer>
  );
}
