import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CompaniesSection } from "@/components/CompaniesSection";
import { StackAboutSection } from "@/components/StackAboutSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <CompaniesSection />
      <StackAboutSection />
    </main>
  );
}
