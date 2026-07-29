import { Card, CardContent } from "@/components/ui/card";
import { getTechnologyIcon } from "@/components/icons/content-icons";
import type { TechStackItem } from "@/types/content";

type TechCardProps = Pick<TechStackItem, "name" | "description" | "icon">;

const TechCard = (props: TechCardProps) => {
  const Icon = getTechnologyIcon(props.icon);

  return (
    <Card className="flex items-center justify-start">
      <CardContent className="flex flex-row items-center p-4 gap-3">
        <div className="w-8 h-8">
          <Icon className="w-8 h-8" />
        </div>
        <div>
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
