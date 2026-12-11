import { HeroSection } from "@/components/sections/HeroSection";
import { CompressorScrollSection } from "@/components/sections/CompressorScrollSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { EquipmentShowcaseSection } from "@/components/sections/EquipmentShowcaseSection";
import { RefrigerationCycleSection } from "@/components/sections/RefrigerationCycleSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { EfficiencyAndMaintenanceSection } from "@/components/sections/EfficiencyAndMaintenanceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Engineering Below Zero | SHA CoolEase LTD",
  description:
    "Precision commercial and industrial refrigeration engineering, cold room solutions, installation and maintenance across the United Kingdom.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompressorScrollSection />
      <ServicesSection />
      <EquipmentShowcaseSection />
      <RefrigerationCycleSection />
      <AboutSection />
      <IndustriesSection />
      <ProjectsSection />
      <ProcessSection />
      <EfficiencyAndMaintenanceSection />
      <ContactSection />
    </>
  );
}
