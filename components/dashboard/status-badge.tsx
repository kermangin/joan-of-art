import { Badge } from "@/components/ui/badge";

export function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge variant="outline" className="border-accent/40 bg-accent/10 text-accent">
      {children}
    </Badge>
  );
}
