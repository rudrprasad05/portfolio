import { getTechnologyIcon } from "@/components/icons/content-icons";
import type { ExperienceCardContent } from "@/types/content";
import { format, parse } from "date-fns";
import { Calendar, Clock } from "lucide-react";

function formatExperienceDate(date: string): string {
  const parsed = parse(date, "d MMMM yyyy", new Date());

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return format(parsed, "dd/MM/yyyy");
}

const JobCard = (props: ExperienceCardContent) => {
  const {
    duration,
    durationType,
    startDate,
    endDate,
    role,
    location,
    technologies,
    summary,
  } = props;
  const formattedStartDate = formatExperienceDate(startDate);
  const formattedEndDate = formatExperienceDate(endDate);

  return (
    <div className="mb-8">
      <div className="text-secondary-foreground/80 text-sm flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
        <div className="flex gap-2 items-center">
          <Calendar className="w-4 h-4" />
          <span>{formattedStartDate}</span>
          <span>-</span>
          <span>{formattedEndDate}</span>
        </div>
        <div className="flex gap-2 items-center">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
          <span className="lowercase">{durationType}</span>
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="text-xl md:text-2xl capitalize">{role}</div>
        <div className="">
          <h2 className="text-muted-foreground/70 text-xs">Description</h2>
          <p className="text-secondary-foreground/80 text-base md:text-sm md:text-justify">
            {summary}
          </p>
        </div>
        <div>
          <h2 className="text-muted-foreground/70 text-xs">Location</h2>
          <p className="text-secondary-foreground/80 text-base md:text-sm md:text-justify">
            {location}
          </p>
        </div>
        <div className="">
          <h2 className="text-muted-foreground/70 text-xs">Tech Stack</h2>
          <div className="flex flex-wrap gap-4 mt-2">
            {technologies.map((t) => {
              const Icon = getTechnologyIcon(t.icon);

              return (
              <div
                key={t.name}
                className="transition flex-col justify-center flex gap-2 items-center"
              >
                <div className="transition w-8 h-8">
                  <Icon className="w-8 h-8" />
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  {t.name}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
