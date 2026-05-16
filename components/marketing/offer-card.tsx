import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type OfferCardProps = {
  title: string;
  kicker: string;
  description: string;
  bullets: string[];
  href: string;
  cta: string;
};

export function OfferCard({ title, kicker, description, bullets, href, cta }: OfferCardProps) {
  return (
    <Card className="rounded-md border-foreground/15 bg-card/80 shadow-none">
      <CardHeader>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{kicker}</p>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="leading-7 text-muted-foreground">{description}</p>
        <ul className="mt-6 space-y-3 text-sm">
          {bullets.map((bullet) => (
            <li key={bullet} className="border-l border-accent pl-3">{bullet}</li>
          ))}
        </ul>
        <Button asChild className="mt-7" variant="outline">
          <Link href={href}>{cta}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
