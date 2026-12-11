import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import { getAllReads } from "@/lib/content/reads";
import { getSiteSettings } from "@/lib/content/settings";
import Link from "next/link";

const Page = async () => {
  const [site, reads] = await Promise.all([getSiteSettings(), getAllReads()]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-5xl">{site.devlogPageTitle}</h1>
          <p className="text-base md:text-lg text-muted-foreground/90">
            {site.devlogPageDescription}
          </p>
        </div>
        <div className="mt-6">
          {reads.map((read) => {
            const content = <div className="py-2">{read.title}</div>;

            return read.externalUrl ? (
              <Link key={read.slug} href={read.externalUrl} target="_blank">
                {content}
              </Link>
            ) : (
              <div key={read.slug}>{content}</div>
            );
          })}
        </div>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default Page;
