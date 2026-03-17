import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(198,162,74,0.10),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(198,162,74,0.06),transparent_35%)]" />

      <div className="relative z-10 mx-auto grid max-w-350 grid-cols-1 gap-14 px-6 md:px-10 xl:grid-cols-2 xl:gap-20 xl:px-16">
        {/* LEFT IMAGE */}
        <div className="relative">
          <div className="relative mx-auto w-full max-w-155">
            {/* thin decorative frame */}
            <div className="absolute -left-6 top-10 h-[82%] w-[84%] border border-[#c6a24a]/18" />
            <div className="absolute -bottom-6 -right-7 h-28 w-28 border border-[#c6a24a]/18 md:h-36 md:w-36" />

            <div className="relative border border-[#c6a24a]/20 bg-[#0b0b0b] p-4 md:p-5">
              <div className="relative aspect-4/5 w-full overflow-hidden border border-[#c6a24a]/20">
                <Image
                  src="/images/hitam.jpg"
                  alt="Hanny Maeda playing saxophone"
                  fill
                  className="object-cover"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex items-center">
          <div className="max-w-155">
            {/* top label */}
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px w-14 bg-[#c6a24a]" />
              <span className="text-[12px] uppercase tracking-[0.34em] text-[#c6a24a]">
                About the Artist
              </span>
            </div>

            {/* heading */}
            <h2 className="font-serif text-[48px] leading-[1.02] tracking-[-0.02em] text-white md:text-[64px] xl:text-[78px]">
              A Voice Through
              <br />
              <span className="italic text-[#c6a24a]">the Saxophone</span>
            </h2>

            {/* small accent line */}
            <div className="mt-8 h-px w-20 bg-[#c6a24a]/60" />

            {/* paragraph */}
            <div className="mt-8 space-y-8 text-[18px] leading-[1.85] text-white/72">
              <p>
                Hanny Maeda is a saxophone performer and content creator known
                for expressive and cinematic saxophone covers. Her performances
                combine elegance, emotion, and modern visual storytelling,
                bringing familiar melodies to life through the soulful sound of
                the saxophone.
              </p>

              <p>
                Through her music and performances, she shares emotional
                interpretations of songs and creates a unique artistic identity
                that blends style, passion, and musical storytelling.
              </p>
            </div>

            {/* divider */}
            <div className="mt-12 h-px w-full bg-[#c6a24a]/12" />

            {/* bottom highlights */}
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif text-[42px] leading-none text-[#c6a24a] md:text-[52px]">
                  Cinematic
                </h3>
                <p className="mt-3 text-[14px] uppercase tracking-[0.28em] text-white/55">
                  Cover Style
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[42px] leading-none text-[#c6a24a] md:text-[52px]">
                  Elegant
                </h3>
                <p className="mt-3 text-[14px] uppercase tracking-[0.28em] text-white/55">
                  Performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}