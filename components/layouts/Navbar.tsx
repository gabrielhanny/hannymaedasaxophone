"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Music2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Covers", href: "#covers" },
  { label: "Style", href: "#style" },
  { label: "Gallery", href: "#gallery" },
  { label: "Platforms", href: "#platforms" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (openMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#c6a24a]/20 bg-black/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 w-full max-w- items-center justify-between px-5 md:px-8 xl:px-14">
          <Link href="#home" className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center border border-[#c6a24a]/70 text-[#c6a24a]">
              <Music2 className="h-5 w-5" strokeWidth={1.8} />
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-serif text-[28px] tracking-[0.01em] text-white">
                Hanny Maeda
              </span>
              <span className="mt-2 text-[11px] uppercase tracking-[0.32em] text-[#c6a24a]">
                Saxophone Artist
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-11 xl:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] uppercase tracking-[0.22em] text-white/85 transition duration-300 hover:text-[#c6a24a]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="https://youtube.com/@gabrielhanny"
            target="_blank"
            className="hidden border border-[#c6a24a] bg-[#d4af37] px-8 py-4 text-[14px] uppercase tracking-[0.22em] text-black transition duration-300 hover:bg-[#e0bc4b] xl:inline-flex"
          >
            Watch on YouTube
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpenMenu((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center border border-[#c6a24a]/60 text-[#c6a24a] transition hover:bg-[#c6a24a]/10 xl:hidden"
          >
            {openMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {openMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenMenu(false)}
              className="fixed inset-0 z-40 bg-black/70 xl:hidden"
            />

            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed left-4 right-4 top-24 z-50 border border-[#c6a24a]/25 bg-[#0a0a0a] p-6 shadow-[0_0_40px_rgba(198,162,74,0.08)] xl:hidden"
            >
              <nav className="flex flex-col">
                {navItems.map((item, index) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenMenu(false)}
                    className={`py-4 text-sm uppercase tracking-[0.22em] text-white/85 transition hover:text-[#c6a24a] ${
                      index !== navItems.length - 1
                        ? "border-b border-[#c6a24a]/12"
                        : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href="https://www.youtube.com/@hannymaeda532"
                target="_blank"
                onClick={() => setOpenMenu(false)}
                className="mt-6 inline-flex w-full items-center justify-center border border-[#c6a24a] bg-[#d4af37] px-6 py-4 text-sm uppercase tracking-[0.2em] text-black transition hover:bg-[#e0bc4b]"
              >
                Watch on YouTube
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}