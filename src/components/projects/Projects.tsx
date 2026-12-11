import type { ProjectCardContent } from "@/types/content";

import ProjectCard from "./ProjectCard";

const Projects = ({
  projects,
  title,
  description,
}: {
  projects: ProjectCardContent[];
  title: string;
  description: string;
}) => {
  return (
    <div className="mt-10 md:mt-16">
      <div className="mb-6">
        <h2 className="">{title}</h2>
        <p className="text-muted-foreground/70">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
