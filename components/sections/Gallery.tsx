import Image from "next/image";

const galleryImages = [
  {
    id: 1,
    src: "/images/satu.jpg",
    alt: "Gallery image one",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    id: 2,
    src: "/images/dua.jpg",
    alt: "Gallery image two",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    src: "/images/tiga.jpg",
    alt: "Gallery image three",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    id: 4,
    src: "/images/gold.jpg",
    alt: "Gallery image four",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    src: "/images/lima.jpg",
    alt: "Gallery image five",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 6,
    src: "/images/king.jpg",
    alt: "Gallery image six",
    className: "md:col-span-1 md:row-span-1",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,162,74,0.06),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(198,162,74,0.05),transparent_35%)]" />

      <div className="relative z-10 mx-auto max-w-350 px-6 md:px-10 xl:px-16">
        <div className="mx-auto max-w-190 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="h-px w-14 bg-[#c6a24a]" />
            <span className="text-[12px] uppercase tracking-[0.34em] text-[#c6a24a]">
              Visual Atmosphere
            </span>
            <div className="h-px w-14 bg-[#c6a24a]" />
          </div>

          <h2 className="font-serif text-[48px] leading-[0.98] tracking-[-0.02em] text-white md:text-[64px] xl:text-[78px]">
            Music <span className="italic text-[#c6a24a]">Gallery</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-[320px_220px_220px] md:gap-5">
          {galleryImages.map((image) => (
            <article
              key={image.id}
              className={`group relative overflow-hidden border border-white/5 bg-[#0a0a0a] ${image.className}`}
            >
              <div className="relative h-80 w-full md:h-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/25 opacity-80 transition duration-500 group-hover:opacity-60" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}