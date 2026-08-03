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
        <article className="mx-auto max-w-3xl">
          <Link
            href="/reads"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground/70 transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Reads
          </Link>

          <header>
            <h1 className="text-5xl">{read.title}</h1>
            {meta.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground/60">
                {meta.join(" / ")}
              </div>
            )}
            <p className="mt-6 text-lg text-muted-foreground/90">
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
              <div className="mt-10 h-80 w-full overflow-hidden rounded-lg">
                <img
                  src={read.coverImage}
                  className="h-full w-full object-cover"
                  alt={read.title}
                />
              </div>
            )}
          </header>

          {read.content && (
            <div className="mt-10 space-y-5 leading-7 text-muted-foreground/90">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h2 className="pt-4 text-3xl text-foreground">
                      {children}
                    </h2>
                  ),
                  h2: ({ children }) => (
                    <h2 className="pt-4 text-2xl text-foreground">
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
                    <ul className="ml-6 list-disc space-y-2">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="ml-6 list-decimal space-y-2">{children}</ol>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l border-muted-foreground/30 pl-4 italic">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children }) => (
                    <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm text-foreground">
                      {children}
                    </code>
                  ),
                  img: ({ src, alt }) => (
                    <img
                      src={src}
                      alt={alt ?? ""}
                      className="w-full rounded-lg object-cover"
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
