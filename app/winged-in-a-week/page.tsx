import { CtaBlock } from "@/components/marketing/cta-block";
import { HeroSection } from "@/components/marketing/hero-section";
import { PageShell } from "@/components/marketing/page-shell";

const steps = [
  "Cocoon foundation reviewed and locked",
  "Homepage direction approved from the strategy",
  "Core pages built in a focused one-week sprint",
  "QA, handoff, and In Full Flight readiness",
];

export default function WingedPage() {
  return (
    <PageShell>
      <HeroSection
        eyebrow="Winged in a Week"
        title="One week. One website. Delivered without apology."
        copy="For founders who are done managing the project themselves. The strategy comes from the Cocoon, the build moves through the dashboard, and the handoff feels like relief."
        primaryCta={{ href: "/qualifier", label: "Start the qualifier" }}
        secondaryCta={{ href: "/thank-you/winged-in-a-week", label: "View next steps" }}
      />
      <section className="mx-auto w-full max-w-7xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="rounded-md border border-foreground/15 bg-card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Day {index + 1}
              </p>
              <p className="mt-4 text-lg font-semibold leading-7">{step}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBlock
        title="Ready founders do not need another month of meetings."
        copy="Answer the six questions that tell us whether this is ready for a one-week build or needs the Cocoon foundation first."
        href="/qualifier"
        label="Answer six questions"
      />
    </PageShell>
  );
}
