import { CredibilitySection } from "./components/home/CredibilitySection";
import { HeroSection } from "./components/home/HeroSection";
import { ProblemSection } from "./components/home/ProblemSection";
import { ProgramSection } from "./components/home/ProgramSection";
import { SolutionSection } from "./components/home/SolutionSection";
import { WaitlistSection } from "./components/home/WaitlistSection";
import { homeContent } from "./content/home";

export default function Home() {
  return (
    <main className="min-h-screen pb-16 text-[var(--foreground)] md:pb-24">
      <HeroSection content={homeContent.hero} />
      <div className="section-divider mt-24 md:mt-32" />
      <ProblemSection content={homeContent.problem} />
      <div className="section-divider mt-20 md:mt-24" />
      <SolutionSection content={homeContent.solution} />
      <div className="section-divider mt-20 md:mt-24" />
      <ProgramSection content={homeContent.program} />
      <div className="section-divider mt-20 md:mt-24" />
      <CredibilitySection content={homeContent.credibility} />
      <div className="section-divider mt-20 md:mt-24" />
      <WaitlistSection content={homeContent.conversion} />
    </main>
  );
}
