import {
  Heart,
  Film,
  Sparkles,
  Eye,
} from "lucide-react";

const styleItems = [
  {
    id: 1,
    title: "Emotional\nExpression",
    description:
      "Every note carries depth and feeling, transforming melodies into emotional journeys that resonate with the heart.",
    icon: Heart,
  },
  {
    id: 2,
    title: "Cinematic\nArtistry",
    description:
      "Each cover is crafted with visual storytelling in mind, creating an immersive cinematic experience.",
    icon: Film,
  },
  {
    id: 3,
    title: "Elegant\nPerformance",
    description:
      "A feminine and sophisticated stage presence that brings timeless elegance to every performance.",
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Visual\nStorytelling",
    description:
      "Music meets visual artistry, creating captivating content that tells stories beyond the notes.",
    icon: Eye,
  },
];

export default function Style() {
  return (
    <section
      id="style"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(198,162,74,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(198,162,74,0.04),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-350 px-6 md:px-10 xl:px-16">
        <div className="max-w-230">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-14 bg-[#c6a24a]" />
            <span className="text-[12px] uppercase tracking-[0.34em] text-[#c6a24a]">
              What Sets Her Apart
            </span>
          </div>

          <h2 className="font-serif text-[48px] leading-[0.95] tracking-[-0.02em] text-white md:text-[64px] xl:text-[78px]">
            Signature
            <br />
            <span className="italic text-[#c6a24a]">Style</span>
          </h2>

          <p className="mt-8 max-w-215 text-[18px] leading-[1.8] text-white/70">
            A unique artistic identity that blends emotion, elegance, and
            cinematic vision into every saxophone performance.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {styleItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group min-h-105 border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),rgba(255,255,255,0.02))] p-10 transition duration-300 hover:border-[#c6a24a]/18 hover:bg-[linear-gradient(180deg,rgba(198,162,74,0.03),rgba(255,255,255,0.02))]"
              >
                <div className="flex h-14 w-14 items-center justify-center border border-[#c6a24a]/35 text-[#c6a24a] transition duration-300 group-hover:border-[#c6a24a]/60 group-hover:bg-[#c6a24a]/5">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </div>

                <h3 className="mt-10 whitespace-pre-line font-serif text-[30px] leading-[1.18] tracking-[-0.02em] text-white md:text-[34px]">
                  {item.title}
                </h3>

                <p className="mt-8 text-[16px] leading-[1.9] text-white/58">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}