import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { ProgressTracker } from "@/components/dashboard/progress-tracker";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { buildMilestones, clientProject } from "@/lib/mock-data/dashboard";

export default function BuildTrackerPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          Build tracker
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em]">
          Winged in a Week command view
        </h1>
      </div>
      <DashboardCard title="Current build posture" eyebrow={clientProject.offer}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <StatusBadge>{clientProject.status}</StatusBadge>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
              {clientProject.nextStep} The tracker keeps the client oriented without
              creating extra status-update work for the studio.
            </p>
          </div>
          <div className="min-w-36 rounded-md border border-foreground/10 p-4 text-center">
            <p className="text-4xl font-semibold">{clientProject.progress}%</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Complete
            </p>
          </div>
        </div>
      </DashboardCard>
      <DashboardCard title="Milestones" eyebrow="Build week">
        <ProgressTracker milestones={buildMilestones} />
      </DashboardCard>
    </div>
  );
}
