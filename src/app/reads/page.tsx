import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import { getAllReads } from "@/lib/content/reads";
import { getSiteSettings } from "@/lib/content/settings";
import Link from "next/link";

const page = async () => {
  const [site, reads] = await Promise.all([getSiteSettings(), getAllReads()]);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl">{site.readsPageTitle}</h1>
          <p className="text-lg text-muted-foreground/90">
            {site.readsPageDescription}
          </p>
        </div>
        <div className="mt-12">
          {reads.map((read) => {
            const content = (
              <div className="mb-8 pb-8 border-b border-muted-foreground/20">
                <div className="text-xl">{read.title}</div>
                <div className="mt-3 text-muted-foreground/70">
                  {read.excerpt}
                </div>
              </div>
            );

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

export default page;
