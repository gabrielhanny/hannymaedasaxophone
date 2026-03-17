// import Link from "next/link";
// import { Youtube, Music2, Instagram, Twitter } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="border-t border-white/6 bg-black">
//       <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-10 px-6 py-12 md:px-10 xl:flex-row xl:px-16">
        
//         {/* LEFT */}
//         <div className="text-center xl:text-left">
//           <h3 className="font-serif text-[26px] text-white">
//             Hanny Maeda
//           </h3>
//           <p className="mt-2 text-[12px] uppercase tracking-[0.3em] text-[#c6a24a]">
//             Saxophone Artist
//           </p>
//           <p className="mt-4 text-[14px] text-white/60">
//             Cinematic covers & elegant performances
//           </p>
//         </div>

//         {/* CENTER (ICON SOCIAL) */}
//         <div className="flex items-center gap-5">
//           <Link
//             href="https://www.youtube.com/@hannymaeda532"
//             target="_blank"
//             className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
//           >
//             <Youtube className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
//           </Link>

//           <Link
//             href="https://www.tiktok.com/@hannymaeda"
//             target="_blank"
//             className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
//           >
//             <Music2 className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
//           </Link>

//           <Link
//             href="https://www.instagram.com/hannymaeda"
//             target="_blank"
//             className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
//           >
//             <Instagram className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
//           </Link>

//           <Link
//             href="https://x.com/hannymaeda15"
//             target="_blank"
//             className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
//           >
//             <Twitter className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
//           </Link>
//         </div>

//         {/* RIGHT */}
//         <div className="text-center xl:text-right">
//           <p className="text-[13px] text-white/40">
//             Made with 💛 in 2026
//           </p>
//           <p className="mt-1 text-[13px] text-white/30">
//             © Hanny Maeda. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import Link from "next/link";
import { Youtube, Music2, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 bg-black">
      <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-10 px-6 py-10 md:px-10 xl:flex-row xl:px-16">
        <div className="text-center xl:text-left">
          <h3 className="font-serif text-[26px] text-white">Hanny Maeda</h3>
          <p className="mt-2 text-[12px] uppercase tracking-[0.3em] text-[#c6a24a]">
            Saxophone Artist
          </p>
          <p className="mt-4 text-[14px] text-white/60">
            Cinematic covers & elegant performances
          </p>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="https://www.youtube.com/@hannymaeda532"
            target="_blank"
            className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
          >
            <Youtube className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
          </Link>

          <Link
            href="https://www.tiktok.com/@hannymaeda"
            target="_blank"
            className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
          >
            <Music2 className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
          </Link>

          <Link
            href="https://www.instagram.com/hannymaeda"
            target="_blank"
            className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
          >
            <Instagram className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
          </Link>

          <Link
            href="https://x.com/hannymaeda15"
            target="_blank"
            className="group flex h-12 w-12 items-center justify-center border border-white/10 transition duration-300 hover:border-[#c6a24a]/60 hover:bg-[#c6a24a]/10"
          >
            <Twitter className="h-5 w-5 text-white/60 transition group-hover:text-[#c6a24a]" />
          </Link>
        </div>

        <div className="text-center xl:text-right">
          <p className="text-[13px] text-white/40">Made with 💛 in 2026</p>
          <p className="mt-1 text-[13px] text-white/30">
            © Hanny Maeda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}