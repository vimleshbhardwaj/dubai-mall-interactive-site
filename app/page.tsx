import HeroSection from "@/sections/HeroSection";
import WhyPropertySection from "@/sections/WhyPropertySection";
import RetailExperienceSection from "@/sections/RetailExperienceSection";
import LuxuryDistrictSection from "@/sections/LuxuryDistrictSection";
import DiningLifestyleSection from "@/sections/DiningLifestyleSection";
import EntertainmentSection from "@/sections/EntertainmentSection";
import SponsorshipSection from "@/sections/SponsorshipSection";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden bg-black text-white">
      <HeroSection />
      <WhyPropertySection />
      <RetailExperienceSection />
      <LuxuryDistrictSection />
      <DiningLifestyleSection />
      <EntertainmentSection />
      <SponsorshipSection />
    </main>
  );
}
