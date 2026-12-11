import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import TechCard from "@/components/techstack/TechCard";
import { getSiteSettings } from "@/lib/content/settings";
import { getFeaturedTechStackItems } from "@/lib/content/tech-stack";

const Page = async () => {
  const [site, techStack] = await Promise.all([
    getSiteSettings(),
    getFeaturedTechStackItems(),
  ]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="my-2">
          <h2 className="">{site.techStackPageTitle}</h2>
          <p className="text-muted-foreground/70">
            {site.techStackPageDescription}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {techStack.map((d) => (
            <TechCard key={d.slug} {...d} />
          ))}
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default Page;
