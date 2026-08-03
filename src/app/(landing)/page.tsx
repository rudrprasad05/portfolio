import Experience from "@/components/explore/Experience";
import Header from "@/components/explore/Header";
import PaddedContainer from "@/components/global/PaddedContainer";
import Projects from "@/components/projects/Projects";
import TechStack from "@/components/techstack/Tech";
import { getExperienceCards } from "@/lib/content/experience";
import { getProjectCards } from "@/lib/content/projects";
import {
  getProfileSettings,
  getSiteSettings,
  getSocialSettings,
} from "@/lib/content/settings";
import { getFeaturedTechStackItems } from "@/lib/content/tech-stack";

export default async function Home() {
  const [site, profile, socials, projects, jobs, techStack] = await Promise.all([
    getSiteSettings(),
    getProfileSettings(),
    getSocialSettings(),
    getProjectCards(),
    getExperienceCards(),
    getFeaturedTechStackItems(),
  ]);

  return (
    <PaddedContainer>
      <Header profile={profile} socials={socials.links} />
      <Projects
        projects={projects}
        title={site.homeProjectsTitle}
        description={site.homeProjectsDescription}
      />
      <Experience
        jobs={jobs}
        title={site.homeExperienceTitle}
        description={site.homeExperienceDescription}
      />
      <TechStack
        techStack={techStack}
        title={site.homeTechStackTitle}
        description={site.homeTechStackDescription}
      />
    </PaddedContainer>
  );
}
