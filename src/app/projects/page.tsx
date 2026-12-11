import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import { getProjectCards } from "@/lib/content/projects";
import { getSiteSettings } from "@/lib/content/settings";
import ProjectCard from "./ProjectCard";

const page = async () => {
  const [site, projects] = await Promise.all([
    getSiteSettings(),
    getProjectCards(),
  ]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-5xl">{site.projectsPageTitle}</h1>
          <p className="text-base md:text-lg text-muted-foreground/90">
            {site.projectsPageDescription}
          </p>
        </div>
        <div className="mt-8 md:mt-12">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default page;
