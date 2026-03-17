import Link from "next/link";
import { Music2, Youtube } from "lucide-react";

export default function FinalCta() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,162,74,0.06),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(198,162,74,0.05),transparent_35%)]" />

      <div className="relative z-10 mx-auto max-w-275 px-6 text-center md:px-10 xl:px-16">
        <div className="mb-8 flex items-center justify-center gap-5">
          <div className="h-px w-14 bg-[#c6a24a]/70" />
          <Music2 className="h-5 w-5 text-[#c6a24a]" strokeWidth={1.8} />
          <div className="h-px w-14 bg-[#c6a24a]/70" />
        </div>

        <h2 className="font-serif text-[46px] leading-[0.98] tracking-[-0.02em] text-white md:text-[64px] xl:text-[82px]">
          Experience the
          <br />
          <span className="italic text-[#c6a24a]">Sound of Elegance</span>
        </h2>

        <p className="mx-auto mt-8 max-w-190 text-[18px] leading-[1.8] text-white/68">
          Every performance is a journey. Every note tells a story. Subscribe
          to witness the magic of saxophone artistry.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link
            href="https://www.youtube.com/@hannymaeda532"
            target="_blank"
            className="inline-flex min-w-72.5 items-center justify-center gap-3 border border-[#c6a24a] bg-[#d4af37] px-8 py-5 text-[14px] uppercase tracking-[0.24em] text-black transition duration-300 hover:bg-[#e0bc4b]"
          >
            <Youtube className="h-4 w-4" strokeWidth={1.8} />
            Subscribe on YouTube
          </Link>

          <Link
            href="#covers"
            className="inline-flex min-w-72.5 items-center justify-center border border-white/15 px-8 py-5 text-[14px] uppercase tracking-[0.24em] text-white/80 transition duration-300 hover:border-[#c6a24a]/35 hover:text-[#c6a24a]"
          >
            Explore Covers
          </Link>
        </div>
      </div>
    </section>
  );
}