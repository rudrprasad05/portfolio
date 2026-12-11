import type { TechStackItem } from "@/types/content";

import TechCard from "./TechCard";

const TechStack = ({
  techStack,
  title,
  description,
}: {
  techStack: TechStackItem[];
  title: string;
  description: string;
}) => {
  return (
    <div className="mt-10 md:mt-16">
      <div className="mb-6">
        <h2 className="">{title}</h2>
        <p className="text-muted-foreground/70">{description}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        {techStack.map((d) => (
          <TechCard key={d.slug} {...d} />
        ))}
      </div>
    </div>
  );
};

export default TechStack;
