import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { WorkSection } from "@/components/home/WorkSection";
import { MoreGitHubSection } from "@/components/home/MoreGitHubSection";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { AchievementsSection } from "@/components/home/AchievementsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { RoamingGuideSquad } from "@/components/SectionGuides";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WorkSection />
        <MoreGitHubSection />
        <ArchitectureSection />
        <SkillsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <RoamingGuideSquad />

      <footer className="border-t border-hairline pt-8 pb-20 theme-transition">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 sm:flex-row">
          <div className="font-display text-sm font-semibold text-ink">
            Soniya J
          </div>
          <div className="font-sans text-xs text-muted">
            ECE &apos;27 · AI, WebXR &amp; Signal Processing
          </div>
          <div className="font-mono text-[11px] text-muted">© 2026</div>
        </div>
      </footer>
    </div>
  );
}
