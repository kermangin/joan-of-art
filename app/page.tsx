import { CtaBlock } from "@/components/marketing/cta-block";
import { HeroSection } from "@/components/marketing/hero-section";
import { OfferCard } from "@/components/marketing/offer-card";
import { PageShell } from "@/components/marketing/page-shell";

const offers = [
  {
    title: "Cocoon Consult",
    kicker: "Audit + Strategy",
    description:
      "A clarity-first brand audit that shows what is working, what is missing, and what needs to happen before the website gets touched.",
    bullets: ["Full brand and digital presence review", "Brand direction brief", "Website blueprint"],
    href: "/cocoon",
    cta: "Enter the Cocoon",
  },
  {
    title: "Winged in a Week",
    kicker: "Done For You",
    description:
      "A one-week story-led website build for founders who want the strategy carried through without managing another creative project.",
    bullets: ["Cocoon-backed foundation", "Live build tracker", "Launch-ready handoff"],
    href: "/winged-in-a-week",
    cta: "See the build path",
  },
  {
    title: "In Full Flight",
    kicker: "Post Launch",
    description:
      "The future edit subscription: minor updates move fast with AI assistance, complex work escalates to the studio.",
    bullets: ["Minor edit requests", "Studio escalation rules", "Ongoing independence"],
    href: "/cocoon",
    cta: "Start with Cocoon",
  },
];

export default function Home() {
  return (
    <PageShell>
      <HeroSection
        eyebrow="Transformation studio + client portal"
        title="Your brand changes people. Make sure your website knows that."
        copy="The Joan of Art helps transformation brands communicate boldly online through story-led websites, clarity-first systems, and execution that charges forward without apology."
        primaryCta={{ href: "/cocoon", label: "Start with Cocoon" }}
        secondaryCta={{ href: "/qualifier", label: "Already ready?" }}
        variant="editorial"
      />
      <section className="border-b border-foreground/10 bg-card/45">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Cocoon Consult
            </p>
            <h2 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-[-0.035em] md:text-6xl">
              Revision loops start before the build. The Cocoon fixes the sequence.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              The first move is not a moodboard. It is a clear-eyed audit of the story,
              positioning, website, and conversion gaps that are making the brand feel
              smaller than the work.
            </p>
          </div>
          <div className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-md border border-foreground/15 bg-background p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                  The audit
                </p>
                <p className="mt-5 text-3xl font-semibold leading-tight">
                  You explain the brand once. We find the weak beams before anything is
                  built on top of them.
                </p>
              </div>
              <div className="rounded-md bg-accent p-7 text-accent-foreground">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-foreground/70">
                  Output
                </p>
                <p className="mt-5 text-4xl font-semibold">Audit. Direction. Blueprint.</p>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {offers.map((offer) => (
                <OfferCard key={offer.title} {...offer} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBlock
        title="We give you value first. You decide what comes next."
        copy="Book the Cocoon, get the dashboard, and leave with strategic clarity whether or not you ever hire the studio."
        href="/cocoon"
        label="Begin with the audit"
      />
    </PageShell>
  );
}
