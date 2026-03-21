import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { FeaturedAnimals } from "@/components/home/FeaturedAnimals";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturedAnimals />
      <CTASection />
      <Footer />
    </main>
  );
}
