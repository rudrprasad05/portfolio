import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import { getReadCards } from "@/lib/content/reads";
import { getSiteSettings } from "@/lib/content/settings";
import ReadCard from "./ReadCard";

const page = async () => {
  const [site, reads] = await Promise.all([getSiteSettings(), getReadCards()]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-5xl">{site.readsPageTitle}</h1>
          <p className="text-base md:text-lg text-muted-foreground/90">
            {site.readsPageDescription}
          </p>
        </div>
        <div className="mt-8 md:mt-12">
          {reads.length > 0 ? (
            reads.map((read) => <ReadCard key={read.slug} {...read} />)
          ) : (
            <p className="text-muted-foreground/70">
              No reads have been published yet.
            </p>
          )}
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default page;
