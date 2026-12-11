import CmsImage from "@/components/global/CmsImage";
import { getTechnologyIcon } from "@/components/icons/content-icons";
import type { ProjectCardContent } from "@/types/content";
import { Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const ProjectCard = (props: ProjectCardContent) => {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row md:gap-6 mb-8 pb-8 border-b border-muted-foreground/20">
      {props.coverImage && (
        <CmsImage
          src={props.coverImage}
          alt={props.title}
          sizes="(max-width: 768px) 100vw, 40vw"
          className="h-48 w-full rounded-lg md:h-64 md:w-2/4 md:shrink-0"
        />
      )}
      <div className="w-full min-w-0">
        <div className="w-full flex items-start justify-between">
          <div className="text-xl break-words">{props.title}</div>
          <div className="flex shrink-0 items-center gap-3 text-muted-foreground/70">
            {props.githubUrl && (
              <Link target="_blank" aria-label="GitHub" className="-m-2 p-2" href={props.githubUrl}>
                <FaGithub className="w-5 h-5" />
              </Link>
            )}
            {props.liveUrl && (
              <Link target="_blank" aria-label="Live site" className="-m-2 p-2" href={props.liveUrl}>
                <LinkIcon className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-3 md:mt-6 text-muted-foreground/70">{props.summary}</div>
        <div className="flex flex-wrap gap-2 items-center mt-4">
          {props.technologies.map((t) => {
            const Icon = getTechnologyIcon(t.icon);

            return (
            <div
              key={t.name}
              className="transition w-8 h-8 overflow-hidden  flex gap-2 items-center"
            >
              <div className="transition w-8 h-8">
                <Icon className="w-8 h-8" />
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
