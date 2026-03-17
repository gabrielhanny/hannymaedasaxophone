import Image from "next/image";
import Link from "next/link";

const covers = [
  {
    id: 1,
    label: "Emotional",
    title: "My Safe Zone",
    subtitle: "Thai OST – Saxophone Cover",
    image: "/images/pink.jpg",
    href: "https://www.youtube.com/watch?v=5m2wgUrpQ8o",
  },
  {
    id: 2,
    label: "Cinematic",
    title: "No More Blues",
    subtitle: "Thailand No. 1 Song Cover",
    image: "/images/abu.jpg",
    href: "https://www.youtube.com/watch?v=qaMJWbHi6k4",
  },
  {
    id: 3,
    label: "Romantic",
    title: "Romantic Sax Session",
    subtitle: "Original Performance",
    image: "/images/cokelat.jpg",
    href: "https://www.youtube.com/watch?v=Y7JHnYFSb1o",
  },
  {
    id: 4,
    label: "Live",
    title: "Cinematic Sax Performance",
    subtitle: "Live Session",
    image: "/images/ungu.jpg",
    href: "https://www.youtube.com/watch?v=I8UT9Pqmc5s",
  },
];

export default function FeaturedCovers() {
  return (
    <section
      id="covers"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(198,162,74,0.08),transparent_40%)]" />

      <div className="relative z-10 mx-auto max-w-350 px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-14 bg-[#c6a24a]" />
              <span className="text-[12px] uppercase tracking-[0.34em] text-[#c6a24a]">
                Featured Works
              </span>
            </div>

            <h2 className="font-serif text-[48px] leading-[0.95] tracking-[-0.02em] text-white md:text-[64px] xl:text-[78px]">
              Saxophone
              <br />
              <span className="italic text-[#c6a24a]">Covers</span>
            </h2>
          </div>

          <div className="max-w-130 xl:pt-14">
            <p className="text-[18px] leading-[1.8] text-white/70">
              Discover emotional interpretations of beloved songs, brought to
              life through the soulful sound of the saxophone.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {covers.map((cover) => (
            <Link
              key={cover.id}
              href={cover.href}
              target="_blank"
              className="group block"
            >
              <article className="relative overflow-hidden border border-white/5 bg-[#0a0a0a]">
                <div className="relative h-130 overflow-hidden">
                  <Image
                    src={cover.image}
                    alt={cover.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/20 to-black/80" />

                  <div className="absolute left-5 top-5 border border-[#c6a24a]/30 bg-black/60 px-4 py-2 backdrop-blur-sm">
                    <span className="text-[12px] uppercase tracking-[0.22em] text-[#c6a24a]">
                      {cover.label}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif text-[32px] leading-[1.02] text-white">
                      {cover.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-white/65">
                      {cover.subtitle}
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="https://www.youtube.com/@hannymaeda532"
            target="_blank"
            className="inline-flex items-center gap-3 border border-[#c6a24a]/60 px-8 py-5 text-[14px] uppercase tracking-[0.26em] text-[#c6a24a] transition hover:bg-[#c6a24a]/10"
          >
            View All Covers
            <span className="text-base">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}