import { Card, CardContent } from "@/components/ui/card";
import type { ProjectCardContent } from "@/types/content";
import { SquareArrowOutUpRightIcon } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const ProjectCard = (data: ProjectCardContent) => {
  return (
    <Card>
      <div className="w-full h-52">
        <img
          className="object-cover w-full h-full rounded-t-xl"
          src={data.coverImage}
          alt={data.title}
        />
      </div>
      <CardContent>
        <div className="mt-2">
          <div className="flex items-center justify-between">
            <h3>{data.title}</h3>
            <div className="flex gap-2 text-muted-foreground/70">
              {data.githubUrl && (
                <Link target="_blank" href={data.githubUrl}>
                  <FaGithub className="w-4 h-4" />
                </Link>
              )}
              {data.liveUrl && (
                <Link target="_blank" href={data.liveUrl}>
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
