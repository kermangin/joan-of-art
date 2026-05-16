import { CheckCircle2, Circle, CircleDot } from "lucide-react";

import { cn } from "@/lib/utils";

type Milestone = {
  label: string;
  description: string;
  status: string;
};

export function ProgressTracker({ milestones }: { milestones: Milestone[] }) {
  return (
    <ol className="grid gap-3">
      {milestones.map((milestone, index) => {
        const Icon =
          milestone.status === "complete"
            ? CheckCircle2
            : milestone.status === "active"
              ? CircleDot
              : Circle;

        return (
          <li
            key={milestone.label}
            className={cn(
              "grid gap-4 rounded-md border border-foreground/10 bg-background/55 p-4 md:grid-cols-[80px_1fr_auto]",
              milestone.status === "active" && "border-accent/40 bg-accent/10",
            )}
          >
            <div className="flex items-center gap-3 md:block">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Step {index + 1}
              </span>
              <Icon
                className={cn(
                  "size-5 md:mt-4",
                  milestone.status === "upcoming" ? "text-muted-foreground" : "text-accent",
                )}
              />
            </div>
            <div>
              <p className="font-semibold">{milestone.label}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{milestone.description}</p>
            </div>
            <div
              className={cn(
                "h-fit w-fit rounded-sm border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
                milestone.status === "complete" &&
                  "border-accent/30 bg-accent/10 text-accent",
                milestone.status === "active" &&
                  "border-accent bg-accent text-accent-foreground",
                milestone.status === "upcoming" &&
                  "border-foreground/10 text-muted-foreground",
              )}
            >
              {milestone.status}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
