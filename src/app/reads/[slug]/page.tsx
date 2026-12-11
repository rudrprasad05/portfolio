import CmsImage from "@/components/global/CmsImage";
import FullWidthContainer from "@/components/global/FullWidthContainer";
import PaddedContainer from "@/components/global/PaddedContainer";
import {
  getReadBySlug,
  getReadSlugs,
} from "@/lib/content/reads";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

export const dynamicParams = false;

type ReadPageProps = {
  params: {
    slug: string;
  };
};

function formatDate(value?: string): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function generateStaticParams() {
  return getReadSlugs().then((slugs) => slugs.map((slug) => ({ slug })));
}

export async function generateMetadata({
  params,
}: ReadPageProps): Promise<Metadata> {
  const read = await getReadBySlug(params.slug);

  if (!read) {
    return {};
  }

  return {
    title: read.title,
    description: read.excerpt,
  };
}

const ReadPage = async ({ params }: ReadPageProps) => {
  const read = await getReadBySlug(params.slug);

  if (!read) {
    notFound();
  }

  const publishedAt = formatDate(read.publishedAt);
  const meta = [
    publishedAt,
    read.author,
    read.category,
    read.readingTime ? `${read.readingTime} min read` : undefined,
  ].filter(Boolean);

  return (
    <PaddedContainer>
      <FullWidthContainer>
        <article className="mx-auto max-w-3xl min-w-0 [overflow-wrap:anywhere]">
          <Link
            href="/reads"
            className="mb-10 hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground/70 transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Reads
          </Link>

          <header>
            <h1 className="text-3xl md:text-5xl">{read.title}</h1>
            {meta.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground/60">
                {meta.join(" / ")}
              </div>
            )}
            <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground/90">
              {read.excerpt}
            </p>
            {read.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {read.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {read.coverImage && (
              <CmsImage
                src={read.coverImage}
                alt={read.title}
                sizes="(max-width: 768px) 100vw, 768px"
                priority
                className="mt-6 h-52 w-full rounded-lg md:mt-10 md:h-80"
              />
            )}
          </header>

          {read.content && (
            <div className="mt-8 md:mt-10 space-y-5 text-base leading-7 text-muted-foreground/90">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h2 className="pt-4 text-2xl md:text-3xl text-foreground">
                      {children}
                    </h2>
                  ),
                  h2: ({ children }) => (
                    <h2 className="pt-4 text-xl md:text-2xl text-foreground">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="pt-2 text-xl text-foreground">
                      {children}
                    </h3>
                  ),
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      className="text-foreground underline underline-offset-4"
                      target={href?.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href?.startsWith("http")
                          ? "noreferrer noopener"
                          : undefined
                      }
                    >
                      {children}
                    </a>
                  ),
                  ul: ({ children }) => (
                    <ul className="ml-5 list-disc space-y-2">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="ml-5 list-decimal space-y-2">{children}</ol>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l border-muted-foreground/30 pl-4 italic">
                      {children}
                    </blockquote>
                  ),
                  pre: ({ children }) => (
                    <pre className="max-w-full overflow-x-auto rounded-lg bg-muted p-4 text-sm [overflow-wrap:normal] [&>code]:bg-transparent [&>code]:p-0">
                      {children}
                    </pre>
                  ),
                  code: ({ children }) => (
                    <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm text-foreground">
                      {children}
                    </code>
                  ),
                  img: ({ src, alt }) => (
                    // eslint-disable-next-line @next/next/no-img-element -- markdown images have unknown dimensions
                    <img
                      src={src}
                      alt={alt ?? ""}
                      className="h-auto max-w-full rounded-lg"
                    />
                  ),
                }}
              >
                {read.content}
              </ReactMarkdown>
            </div>
          )}

          {read.externalUrl && (
            <Link
              href={read.externalUrl}
              target="_blank"
              className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground/70 transition hover:text-foreground"
            >
              Open external source
              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </article>
      </FullWidthContainer>
    </PaddedContainer>
  );
};

export default ReadPage;
