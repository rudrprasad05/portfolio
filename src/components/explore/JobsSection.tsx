import type { ExperienceCardContent } from "@/types/content";
import clsx from "clsx";
import { Clock, MapPin } from "lucide-react";

const JobsSection = (props: ExperienceCardContent) => {
  const {
    startDate,
    summary,
    role,
    location,
    endDate,
    duration,
    durationType,
    isLast,
  } = props;

  return (
    <>
      <div className="grid place-content-start grid-cols-[1rem_minmax(0,1fr)] md:grid-cols-12 gap-4 items-center min-h-[160px] md:min-h-[200px]">
        <div className="text-muted-foreground/70 col-span-2 h-full hidden md:flex flex-col justify-between text-sm">
          <div>{startDate}</div>
          <div className="">{endDate}</div>
        </div>
        <div className="md:col-span-1 h-full flex flex-col items-center gap-2 py-1">
          <div
            content=""
            className="aspect-square rounded-full w-4 h-4 border-solid border-2 border-muted-foreground/40"
          ></div>
          <div
            content=""
            className="rounded-full h-full w-[2px] bg-muted-foreground/40"
          ></div>
          <div
            content=""
            className="aspect-square rounded-full w-4 h-4 border-solid border-2 border-muted-foreground/40"
          ></div>
        </div>

        <div className="md:col-span-9 min-w-0 md:min-h-[200px]">
          <div className="mb-1 text-xs text-muted-foreground/70 md:hidden">
            {startDate} – {endDate}
          </div>
          <div className="mb-3 flex flex-col gap-1">
            <div className="text-xl font-bold">{role}</div>
            <div className=" text-muted-foreground/70 text-sm flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {location}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <div className="flex items-center gap-2">
                  <span>{duration}</span>
                  <span>{durationType.toLowerCase()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:text-justify text-primary/90">{summary}</div>
        </div>
      </div>
      <div
        className={clsx(
          "grid place-content-start grid-cols-[1rem_minmax(0,1fr)] md:grid-cols-12 gap-4 items-center ",
          isLast ? "hidden" : "grid",
        )}
      >
        <div className="col-span-2 hidden md:block"></div>
        <div className="md:col-span-1 h-full flex flex-col items-center gap-2 py-1">
          <div
            content=""
            className="rounded-full w-[2px] h-[50px] border border-muted-foreground/20 border-dashed"
          ></div>
        </div>
      </div>
    </>
  );
};

export default JobsSection;
