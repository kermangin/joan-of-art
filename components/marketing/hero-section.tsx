import Link from "next/link";

import { Button } from "@/components/ui/button";

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  copy: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  variant?: "default" | "editorial";
};

export function HeroSection({
  eyebrow,
  title,
  copy,
  primaryCta,
  secondaryCta,
  variant = "default",
}: HeroSectionProps) {
  if (variant === "editorial") {
    return (
      <section className="relative isolate overflow-hidden border-b border-foreground/10 bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(239,232,215,0.08),transparent_38%),radial-gradient(circle_at_84%_20%,rgba(129,42,52,0.55),transparent_28%)]" />
        <div className="absolute inset-x-0 top-16 h-px bg-primary-foreground/15" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl items-stretch gap-0 px-5 md:grid-cols-[1.12fr_0.88fr]">
          <div className="flex flex-col justify-between py-12 md:py-16">
            <div>
              <p className="w-fit border border-primary-foreground/20 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary-foreground/80">
                {eyebrow}
              </p>
              <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.9] tracking-[-0.04em] md:text-8xl lg:text-9xl">
                {title}
              </h1>
            </div>
            <div className="mt-10 grid gap-8 border-t border-primary-foreground/15 pt-8 md:grid-cols-[0.85fr_1.15fr]">
              <p className="text-sm uppercase tracking-[0.26em] text-primary-foreground/55">
                Foundation first. Everything else follows.
              </p>
              <div>
                <p className="max-w-2xl text-lg leading-8 text-primary-foreground/78">
                  {copy}
                </p>
                {(primaryCta || secondaryCta) && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {primaryCta && (
                      <Button asChild size="lg" variant="secondary">
                        <Link href={primaryCta.href}>{primaryCta.label}</Link>
                      </Button>
                    )}
                    {secondaryCta && (
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                      >
                        <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <aside className="flex border-t border-primary-foreground/15 py-8 md:border-l md:border-t-0 md:pl-10">
            <div className="flex w-full flex-col justify-between gap-12">
              <div className="ml-auto grid size-40 place-items-center border border-primary-foreground/20 text-center text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
                Clarity
                <span className="block text-primary-foreground">before</span>
                build
              </div>
              <div>
                <p className="text-3xl font-semibold leading-tight md:text-4xl">
                  We are not in the web design business. We are in the business of
                  making your brand finally look like what you actually do.
                </p>
                <div className="mt-10 grid grid-cols-3 border-y border-primary-foreground/15 py-5 text-center text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/55">
                  <span>Audit</span>
                  <span>Story</span>
                  <span>Build</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-foreground/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(129,42,52,0.18),transparent_34%),linear-gradient(135deg,rgba(19,24,34,0.08),transparent_45%)]" />
      <div className="relative mx-auto grid min-h-[78vh] w-full max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.03em] md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {copy}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryCta && (
                <Button asChild size="lg">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild size="lg" variant="outline">
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="border-y border-foreground/20 py-8">
          <p className="text-2xl font-semibold leading-tight">
            Your brand changes people. Make sure your website knows that.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span>Audit</span>
            <span>Blueprint</span>
            <span>Build</span>
          </div>
        </div>
      </div>
    </section>
  );
}
