import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import PublicationsSection from "@/components/PublicationsSection";
import ToolsSection from "@/components/ToolsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ExperienceSection />
        <PublicationsSection />
        <ToolsSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
