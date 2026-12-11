import PaddedContainer from "@/components/global/PaddedContainer";
import FullWidthContainer from "@/components/global/FullWidthContainer";
import { getExperienceCards } from "@/lib/content/experience";
import { getSiteSettings } from "@/lib/content/settings";

import JobCard from "./JobCard";

const page = async () => {
  const [site, jobs] = await Promise.all([
    getSiteSettings(),
    getExperienceCards(),
  ]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-5xl">{site.experiencePageTitle}</h1>
          <p className="text-base md:text-lg text-muted-foreground/90">
            {site.experiencePageDescription}
          </p>
        </div>
        <div className="mt-8 md:mt-12">
          {jobs.map((job) => (
            <JobCard {...job} key={`${job.role}-${job.startDate}`} />
          ))}
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default page;
