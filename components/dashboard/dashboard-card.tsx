import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardCardProps = {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
};

export function DashboardCard({ title, eyebrow, children }: DashboardCardProps) {
  return (
    <Card className="rounded-md border-foreground/15 bg-card/90 shadow-none">
      <CardHeader>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
        )}
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
