import CmsImage from "@/components/global/CmsImage";
import type { ReadCardContent } from "@/types/content";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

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

const ReadCard = (read: ReadCardContent) => {
  const publishedAt = formatDate(read.publishedAt);
  const meta = [
    publishedAt,
    read.category,
    read.readingTime ? `${read.readingTime} min read` : undefined,
  ].filter(Boolean);

  return (
    <article className="mb-8 border-b border-muted-foreground/20 pb-8">
      <Link
        href={`/reads/${read.slug}`}
        className="group flex flex-col gap-4 rounded-lg outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] motion-reduce:transition-none md:flex-row md:items-start md:gap-6"
      >
        {read.coverImage && (
          <CmsImage
            src={read.coverImage}
            alt={read.title}
            sizes="(max-width: 768px) 100vw, 288px"
            className="h-48 w-full rounded-lg md:h-48 md:w-72 md:shrink-0"
            imgClassName="transition group-hover:scale-[1.02]"
          />
        )}
        <div className="w-full min-w-0">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl break-words">{read.title}</h2>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground/70 transition group-hover:text-foreground" />
          </div>
          {meta.length > 0 && (
            <div className="mt-3 text-sm text-muted-foreground/60">
              {meta.join(" / ")}
            </div>
          )}
          <p className="mt-4 text-muted-foreground/70">{read.excerpt}</p>
          {read.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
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
        </div>
      </Link>
    </article>
  );
};

export default ReadCard;
