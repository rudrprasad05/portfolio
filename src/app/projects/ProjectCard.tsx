import { getTechnologyIcon } from "@/components/icons/content-icons";
import type { ProjectCardContent } from "@/types/content";
import { Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const ProjectCard = (props: ProjectCardContent) => {
  return (
    <div className="flex items-start gap-6 mb-8 pb-8 border-b border-muted-foreground/20">
      <div className="w-2/4 h-64">
        <img
          src={props.coverImage}
          className="w-full h-full object-cover rounded-lg "
          alt={props.title}
        />
      </div>
      <div className="w-full">
        <div className="w-full flex items-start justify-between">
          <div className="text-xl ">{props.title}</div>
          <div className="flex items-center gap-2 text-muted-foreground/70">
            {props.githubUrl && (
              <Link target="_blank" href={props.githubUrl}>
                <FaGithub className="w-5 h-5" />
              </Link>
            )}
            {props.liveUrl && (
              <Link target="_blank" href={props.liveUrl}>
                <LinkIcon className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-6 text-muted-foreground/70">{props.summary}</div>
        <div className="flex gap-2 items-center mt-4">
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
