import Link from "next/link";
import {
  Youtube,
  Music2,
  Instagram,
  Twitter,
  ArrowRight,
} from "lucide-react";

const platforms = [
  {
    name: "YouTube",
    description: "Watch cinematic saxophone covers",
    href: "https://www.youtube.com/@hannymaeda532",
    icon: Youtube,
  },
  {
    name: "TikTok",
    description: "Short performances & behind the scenes",
    href: "https://www.tiktok.com/@hannymaeda",
    icon: Music2,
  },
  {
    name: "Instagram",
    description: "Visual stories & performance highlights",
    href: "https://www.instagram.com/hannymaeda",
    icon: Instagram,
  },
  {
    name: "X / Twitter",
    description: "Updates & musical thoughts",
    href: "https://x.com/hannymaeda15",
    icon: Twitter,
  },
];

export default function Platforms() {
  return (
    <section
      id="platforms"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(198,162,74,0.08),transparent_40%)]" />

      <div className="relative z-10 mx-auto grid max-w-350 grid-cols-1 gap-14 px-6 md:px-10 xl:grid-cols-2 xl:gap-20 xl:px-16">
        {/* LEFT */}
        <div className="max-w-140">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-14 bg-[#c6a24a]" />
            <span className="text-[12px] uppercase tracking-[0.34em] text-[#c6a24a]">
              Stay Connected
            </span>
          </div>

          <h2 className="font-serif text-[48px] leading-[0.95] tracking-[-0.02em] text-white md:text-[64px] xl:text-[78px]">
            Follow the
            <br />
            <span className="italic text-[#c6a24a]">Journey</span>
          </h2>

          <p className="mt-8 text-[18px] leading-[1.8] text-white/70">
            Join the community and experience more saxophone magic. From full
            cinematic covers on YouTube to quick performances on TikTok,
            there’s always something new to discover.
          </p>

          {/* small highlight card */}
          <div className="mt-10 border border-[#c6a24a]/20 bg-[#0a0a0a] p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-[#c6a24a]/40 text-[#c6a24a]">
                <Youtube className="h-5 w-5" />
              </div>

              <div>
                <h4 className="font-serif text-[22px] text-[#c6a24a]">
                  New Covers
                </h4>
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Weekly Updates
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-6">
          {platforms.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                target="_blank"
                className="group flex items-center justify-between border border-white/6 bg-[#0a0a0a] p-6 transition duration-300 hover:border-[#c6a24a]/30 hover:bg-[#0c0c0c]"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center border border-[#c6a24a]/35 text-[#c6a24a] transition group-hover:border-[#c6a24a]/70 group-hover:bg-[#c6a24a]/5">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3 className="font-serif text-[22px] text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-white/60">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowRight className="h-5 w-5 text-white/40 transition group-hover:translate-x-1 group-hover:text-[#c6a24a]" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}