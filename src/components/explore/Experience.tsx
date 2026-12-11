import type { ExperienceCardContent } from "@/types/content";

import JobsSection from "./JobsSection";

const Experience = ({
  jobs,
  title,
  description,
}: {
  jobs: ExperienceCardContent[];
  title: string;
  description: string;
}) => {
  return (
    <div className="mt-10 md:mt-16">
      <div className="mb-6">
        <h2 className="">{title}</h2>
        <p className="text-muted-foreground/70">{description}</p>
      </div>
      {jobs.map((job) => (
        <JobsSection key={`${job.role}-${job.startDate}`} {...job} />
      ))}
    </div>
  );
};

export default Experience;
