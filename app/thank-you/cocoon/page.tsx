import Link from "next/link";

import { CtaBlock } from "@/components/marketing/cta-block";
import { PageShell } from "@/components/marketing/page-shell";
import { Button } from "@/components/ui/button";

export default function CocoonThankYouPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-4xl px-5 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          Cocoon booking confirmed
        </p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.03em]">
          Your dashboard is ready. The foundation work starts now.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          This is the next-step experience after Cocoon booking: dashboard access,
          Cocoon Credit, and 30 days of In Full Flight when you move into Winged from here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/winged-in-a-week">Use Cocoon Credit</Link>
          </Button>
        </div>
      </section>
      <CtaBlock
        title="What you paid for the Cocoon becomes part of the build."
        copy="Move into Winged in a Week from this decision moment and the Cocoon Credit plus 30 days free In Full Flight are presented together."
        href="/winged-in-a-week"
        label="Move into Winged"
      />
    </PageShell>
  );
}
