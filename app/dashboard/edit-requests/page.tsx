import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { editRequests } from "@/lib/mock-data/dashboard";

export default function EditRequestsPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-5">
      <DashboardCard title="In Full Flight edit requests" eyebrow="AI-assisted later">
        <p className="leading-7 text-muted-foreground">
          Minor edits will eventually be classified and drafted with AI. Complex requests
          escalate to the studio. For now, this page shows the request model clearly
          without accepting live submissions.
        </p>
        <Button className="mt-5" disabled>
          Request form connects later
        </Button>
      </DashboardCard>
      <div className="grid gap-4 md:grid-cols-2">
        {editRequests.map((request) => (
          <DashboardCard key={request.title} title={request.title} eyebrow={request.category}>
            <div className="flex flex-wrap gap-2">
              <StatusBadge>{request.status}</StatusBadge>
              <StatusBadge>{request.risk} risk</StatusBadge>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              This request shows how the future workflow will distinguish fast edits from
              studio-led work.
            </p>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
