import { Card, CardContent } from "@/components/ui/card";
import { getTechnologyIcon } from "@/components/icons/content-icons";
import type { TechStackItem } from "@/types/content";

type TechCardProps = Pick<TechStackItem, "name" | "description" | "icon">;

const TechCard = (props: TechCardProps) => {
  const Icon = getTechnologyIcon(props.icon);

  return (
    <Card className="flex items-center justify-start transition-transform active:scale-[0.98] motion-reduce:transition-none">
      <CardContent className="flex min-w-0 flex-col items-start p-3 gap-2 sm:flex-row sm:items-center sm:p-4 sm:gap-3">
        <div className="w-8 h-8">
          <Icon className="w-8 h-8" />
        </div>
        <div className="min-w-0 break-words">
          <h3>{props.name}</h3>
          <p className="text-sm text-muted-foreground/70">
            {props.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TechCard;
