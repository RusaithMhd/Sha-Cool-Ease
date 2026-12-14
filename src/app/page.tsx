import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  ColdRoomsFeatureSection,
  CompleteRangeAndServicesSection,
  CoreSolutionsSection,
  RemoteChillersFeatureSection,
  WhyShaCoolEaseSection,
} from "@/components/sections/CorporateHomeSections";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "SHA CoolEase LTD | Remote Chillers, Cold Rooms & Refrigeration Engineering",
  description:
    "SHA CoolEase LTD provides remote chillers, cold rooms and commercial refrigeration engineering solutions, including system design, installation and commissioning across the UK.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreSolutionsSection />
      <RemoteChillersFeatureSection />
      <ColdRoomsFeatureSection />
      <CompleteRangeAndServicesSection />
      <IndustriesSection />
      <ProcessSection />
      <ProjectsSection />
      <WhyShaCoolEaseSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
