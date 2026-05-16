import { QualifierForm } from "@/components/forms/qualifier-form";
import { HeroSection } from "@/components/marketing/hero-section";
import { PageShell } from "@/components/marketing/page-shell";

export default function QualifierPage() {
  return (
    <PageShell>
      <HeroSection
        eyebrow="Six-question qualifier"
        title="For founders who already know they want the build handled."
        copy="Six direct questions. Two honest outcomes: move toward Winged in a Week, or build the foundation in the Cocoon first."
      />
      <section className="mx-auto w-full max-w-3xl px-5 py-16">
        <QualifierForm />
      </section>
    </PageShell>
  );
}
