import CmsImage from "@/components/global/CmsImage";
import { Card, CardContent } from "@/components/ui/card";
import type { ProjectCardContent } from "@/types/content";
import { SquareArrowOutUpRightIcon } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const ProjectCard = (data: ProjectCardContent) => {
  return (
    <Card className="transition-transform active:scale-[0.98] motion-reduce:transition-none">
      {data.coverImage && (
        <CmsImage
          src={data.coverImage}
          alt={data.title}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-48 w-full rounded-t-xl md:h-52"
        />
      )}
      <CardContent>
        <div className="mt-2">
          <div className="flex items-center justify-between">
            <h3>{data.title}</h3>
            <div className="flex gap-3 text-muted-foreground/70">
              {data.githubUrl && (
                <Link target="_blank" aria-label="GitHub" className="-m-2.5 p-2.5" href={data.githubUrl}>
                  <FaGithub className="w-4 h-4" />
                </Link>
              )}
              {data.liveUrl && (
                <Link target="_blank" aria-label="Live site" className="-m-2.5 p-2.5" href={data.liveUrl}>
                  <SquareArrowOutUpRightIcon className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
          <p className="text-muted-foreground/70">{data.summary}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
