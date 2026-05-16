import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { StatusBadge } from "@/components/dashboard/status-badge";

export default function AuditPage() {
  const auditSections = [
    "Positioning gaps",
    "Story friction",
    "Conversion flow notes",
    "Recommended next moves",
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <DashboardCard title="Cocoon audit delivery" eyebrow="Studio review">
        <StatusBadge>In studio review</StatusBadge>
        <p className="mt-5 leading-7 text-muted-foreground">
          Audit findings will appear here once the studio has reviewed the brand,
          website, and conversion path. The goal is not more feedback. It is a clear
          foundation for the next decision.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {auditSections.map((section) => (
            <div key={section} className="rounded-md border border-foreground/10 p-4">
              <p className="font-medium">{section}</p>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
