import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import SoftwareIUse from "@/components/SoftwareIUse";
import ScalingReel from "@/components/ScalingReel";
import TheWipe from "@/components/TheWipe";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      {/* Hero Scrollytelling Section */}
      <div className="relative">
        <ScrollyCanvas frameCount={240} />
        <Overlay />
      </div>

      {/* The Software I Use */}
      <SoftwareIUse />

      {/* Immersive Showreel */}
      <ScalingReel />

      {/* Horizontal Before/After Section */}
      <TheWipe />

      {/* Project Grid */}
      <Projects />

      {/* Final Contact Section */}
      <Contact />
    </main>
  );
}
