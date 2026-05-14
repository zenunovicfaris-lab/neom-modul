import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ModeliSection } from "@/components/sections/ModeliSection";
import { PoMjeriSection } from "@/components/sections/PoMjeriSection";
import { GalerijaSection } from "@/components/sections/GalerijaSection";
import { ZastoSection } from "@/components/sections/ZastoSection";
import { RecenzijeSection } from "@/components/sections/RecenzijeSection";
import { KontaktSection } from "@/components/sections/KontaktSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ModeliSection />
        <PoMjeriSection />
        <GalerijaSection />
        <ZastoSection />
        <RecenzijeSection />
        <KontaktSection />
      </main>
      <Footer />
    </>
  );
}
