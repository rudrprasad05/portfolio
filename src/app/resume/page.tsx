import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import { getSiteSettings } from "@/lib/content/settings";

const page = async () => {
  const site = await getSiteSettings();

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-5xl">{site.resumePageTitle}</h1>
          <p className="text-base md:text-lg text-muted-foreground/90">
            {site.resumePageDescription}
          </p>
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default page;
