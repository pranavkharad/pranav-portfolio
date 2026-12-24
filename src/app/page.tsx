import { fetchGitHubProfile } from "@/lib/github";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedLaunches } from "@/components/FeaturedLaunches";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { AboutSection } from "@/components/AboutSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { GitHubSection } from "@/components/GitHubSection";
import { RecruiterOverviewSection } from "@/components/RecruiterOverviewSection";
import { ContactSection } from "@/components/ContactSection";

export const revalidate = 3600;

export default async function HomePage() {
  const githubData = await fetchGitHubProfile();

  return (
    <main>
      <HeroSection />
      <FeaturedLaunches />
      <ProjectShowcase />
      <AboutSection />
      <TechStackSection />
      <ExperienceSection />
      <AchievementsSection />
      <GitHubSection initialData={githubData} />
      <RecruiterOverviewSection />
      <ContactSection />
    </main>
  );
}
