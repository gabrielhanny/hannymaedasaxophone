"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-black" />

      {/* subtle gold glow */}
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_left,rgba(198,162,74,0.15),transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-350 px-6 md:px-10 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-195"
        >
          {/* small label */}
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-12 bg-[#c6a24a]" />
            <span className="text-[12px] uppercase tracking-[0.35em] text-[#c6a24a]">
              Saxophone Artist & Cinematic Cover Performer
            </span>
          </div>

          {/* heading */}
          <h1 className="font-serif text-[56px] leading-[1.1] tracking-tight md:text-[80px] xl:text-[96px]">
            <span className="text-white">Where Elegance</span>
            <br />
            <span className="text-[#d4af37]">Meets the Soul</span>
            <br />
            <span className="text-white">of Saxophone</span>
          </h1>

          {/* description */}
          <p className="mt-8 max-w-150 text-[16px] leading-relaxed text-white/70 md:text-[18px]">
            Hanny Maeda — transforming beloved melodies into captivating
            saxophone performances with cinematic artistry and timeless
            elegance.
          </p>

          {/* buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            {/* Watch covers */}
            <Link
              href="#covers"
              className="group flex items-center gap-3 border border-[#c6a24a] px-7 py-4 text-[14px] uppercase tracking-[0.2em] text-[#c6a24a] transition hover:bg-[#c6a24a]/10"
            >
              ▶ Watch My Covers
            </Link>

            {/* Visit YouTube */}
            <Link
              href="https://www.youtube.com/@hannymaeda532"
              target="_blank"
              className="flex items-center gap-2 text-[14px] uppercase tracking-[0.2em] text-white/70 transition hover:text-[#c6a24a]"
            >
              ↗ Visit YouTube
            </Link>
          </div>
        </motion.div>
      </div>

      {/* bottom scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs tracking-[0.4em] text-white/40">
        SCROLL
      </div>
    </section>
  );
}