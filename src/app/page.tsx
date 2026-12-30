import { AboutSection } from "@/components/sections/AboutSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/sections/Navbar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection showOverviewLink={false} />
        <WorkSection />
      </main>
      <Footer />
    </div>
  );
}
