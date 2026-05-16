import { CtaBlock } from "@/components/marketing/cta-block";
import { HeroSection } from "@/components/marketing/hero-section";
import { OfferCard } from "@/components/marketing/offer-card";
import { PageShell } from "@/components/marketing/page-shell";

export default function CocoonPage() {
  return (
    <PageShell>
      <HeroSection
        eyebrow="Cocoon Consult"
        title="A brand audit that gives you the foundation before anyone starts building."
        copy="The Cocoon is the entry point: a deep evaluation of your positioning, story, website, and conversion path. You walk away with direction you can use, whether you DIY or move into Winged in a Week."
        primaryCta={{ href: "/thank-you/cocoon", label: "Reserve the Cocoon" }}
        secondaryCta={{ href: "/qualifier", label: "Apply for Winged" }}
      />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-16 md:grid-cols-2">
        <OfferCard
          title="The DIY door"
          kicker="Keep the blueprint"
          description="Take the audit, direction brief, and website blueprint with you. Build it yourself with more clarity than you had before."
          bullets={["Positioning evaluation", "Story gap analysis", "Website roadmap"]}
          href="/thank-you/cocoon"
          cta="See the next step"
        />
        <OfferCard
          title="The DFY door"
          kicker="Hand it off"
          description="Use the Cocoon as the foundation for Winged in a Week. Strategy is locked before the build starts, so execution can move."
          bullets={["Cocoon Credit applied", "Build tracker access", "One-week execution path"]}
          href="/winged-in-a-week"
          cta="See Winged"
        />
      </section>
      <CtaBlock
        title="The moment you book, the dashboard opens."
        copy="Questionnaire, audit delivery, brand direction, website blueprint, and future build tracking live in one place."
        href="/thank-you/cocoon"
        label="See the booking flow"
      />
    </PageShell>
  );
}
