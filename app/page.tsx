import Navbar from "@/components/layouts/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedCovers from "@/components/sections/FeaturedCovers";
import Style from "@/components/sections/Style";
import Gallery from "@/components/sections/Gallery";
import Platforms from "@/components/sections/Platforms";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
<About/>
<FeaturedCovers/>
<Style/>
<Gallery/>
<Platforms/>
<FinalCta/>
<Footer/>
    </main>
  );
}