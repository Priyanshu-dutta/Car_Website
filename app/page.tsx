"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import { carData } from "@/data/carData";

// Placeholders for non-specified components
const SpecsGrid = () => (
  <section className="min-h-screen flex items-center justify-center border-t border-white/10">
    <h2 className="text-4xl font-orbitron text-gray-500">SPECS GRID</h2>
  </section>
);
const Features = () => (
  <section className="min-h-screen flex items-center justify-center border-t border-white/10">
    <h2 className="text-4xl font-orbitron text-gray-500">FEATURES</h2>
  </section>
);
const Footer = () => (
  <footer className="py-24 border-t border-white/10 text-center">
    <p className="font-rajdhani text-gray-500">© 2024 MERCEDES-AMG PETRONAS FORMULA ONE TEAM</p>
  </footer>
);

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen w-full selection:bg-bright-gold selection:text-black">
      <Navbar />

      {/* Scroll Experience Section */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={carData.sequence.totalFrames}
            imageFolderPath={carData.sequence.folderPath}
            fileNamePrefix={carData.sequence.fileNamePrefix}
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Content Below */}
      <div className="relative z-20 bg-pagani-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
