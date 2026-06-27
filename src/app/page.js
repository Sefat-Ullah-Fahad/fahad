import AboutSection from "@/components/home/AboutSection";
import Hero from "@/components/home/Hero";
import ProjectsSection from "@/components/home/ProjectsSection";
import ServicesSection from "@/components/home/Services";
import StatsSection from "@/components/home/StatsSection";
import TechStack from "@/components/home/TechStack";
import Image from "next/image";

export default function Home() {
  return (
  <div>
     <Hero></Hero>
      <StatsSection></StatsSection>
      <AboutSection></AboutSection>
     <TechStack></TechStack>
     <ServicesSection></ServicesSection>
     <ProjectsSection></ProjectsSection>

    
  </div>
  );
}
