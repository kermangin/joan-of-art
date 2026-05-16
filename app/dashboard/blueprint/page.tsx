import { DashboardCard } from "@/components/dashboard/dashboard-card";

const sections = ["Homepage story arc", "Offer page flow", "Conversion checkpoints", "Launch handoff"];

export default function BlueprintPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <DashboardCard title="Website blueprint" eyebrow="Strategic roadmap">
        <p className="mb-6 leading-7 text-muted-foreground">
          The blueprint turns audit clarity into a practical page plan. It should tell the
          client what to build, why it matters, and what the website needs to make obvious.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section} className="rounded-md border border-foreground/10 p-4">
              <p className="font-medium">{section}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Strategic notes from the approved Cocoon output will live here.
              </p>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
