import Link from "next/link";

import { PageShell } from "@/components/marketing/page-shell";
import { Button } from "@/components/ui/button";

export default function WingedThankYouPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-4xl px-5 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          Winged in a Week confirmed
        </p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.03em]">
          The build tracker is open. You do not need to chase the work.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          The week ahead is simple: questionnaire locked, strategy reviewed, build
          milestones visible, and next steps gathered in the dashboard.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard/build-tracker">View build tracker</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/dashboard/edit-requests">Preview edit requests</Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
