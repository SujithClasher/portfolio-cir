import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { KpiSummaryStrip } from "@/components/KpiSummaryStrip";
import { SkillsMixSection } from "@/components/SkillsMixSection";
import { TradeLineSection } from "@/components/TradeLineSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { Footer, SoftEnquirySection } from "@/components/SoftEnquirySection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <KpiSummaryStrip />
        <SkillsMixSection />
        <TradeLineSection />
        <ProjectsSection />
        <CredentialsSection />
        <SoftEnquirySection />
      </main>
      <Footer />
    </div>
  );
}
