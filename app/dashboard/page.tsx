import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardCheck, TimerReset } from "lucide-react";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { ProgressTracker } from "@/components/dashboard/progress-tracker";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { buildMilestones, clientProject, dashboardFiles } from "@/lib/mock-data/dashboard";

export default function DashboardPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Client dashboard
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em]">
            {clientProject.client}
          </h1>
        </div>
        <StatusBadge>{clientProject.status}</StatusBadge>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <DashboardCard title="Project status" eyebrow={clientProject.offer}>
          <div className="grid gap-6">
            <div className="rounded-md border border-accent/25 bg-accent/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StatusBadge>{clientProject.status}</StatusBadge>
                <span className="text-sm font-semibold text-accent">
                  {clientProject.progress}% complete
                </span>
              </div>
              <p className="mt-5 text-2xl font-semibold leading-tight">
                {clientProject.nextStep}
              </p>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <span>Overall progress</span>
                <span>{clientProject.progress}%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${clientProject.progress}%` }}
                />
              </div>
            </div>
            <div className="grid gap-3 text-sm md:grid-cols-3">
              <div className="rounded-md border border-foreground/10 p-3">
                <ClipboardCheck className="mb-3 size-4 text-accent" />
                <p className="font-medium">Current gate</p>
                <p className="mt-1 text-muted-foreground">Questionnaire</p>
              </div>
              <div className="rounded-md border border-foreground/10 p-3">
                <TimerReset className="mb-3 size-4 text-accent" />
                <p className="font-medium">Studio mode</p>
                <p className="mt-1 text-muted-foreground">Audit prep</p>
              </div>
              <div className="rounded-md border border-foreground/10 p-3">
                <CalendarDays className="mb-3 size-4 text-accent" />
                <p className="font-medium">Window</p>
                <p className="mt-1 text-muted-foreground">{clientProject.launchWindow}</p>
              </div>
            </div>
            <Button asChild className="w-fit" variant="outline">
              <Link href="/dashboard/questionnaire">
                Go to next step <ArrowRight />
              </Link>
            </Button>
          </div>
        </DashboardCard>
        <DashboardCard title="Files and deliverables">
          <div className="space-y-3">
            {dashboardFiles.map((file) => (
              <div
                key={file.name}
                className="flex flex-col gap-3 border-b border-foreground/10 pb-3 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-muted-foreground">{file.type}</p>
                </div>
                <StatusBadge>{file.status}</StatusBadge>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
      <DashboardCard title="Build tracker" eyebrow="Foundation to flight">
        <ProgressTracker milestones={buildMilestones} />
      </DashboardCard>
    </div>
  );
}
