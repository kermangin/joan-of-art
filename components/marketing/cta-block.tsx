import Link from "next/link";

import { Button } from "@/components/ui/button";

type CtaBlockProps = {
  title: string;
  copy: string;
  href: string;
  label: string;
};

export function CtaBlock({ title, copy, href, label }: CtaBlockProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.02em]">{title}</h2>
          <p className="mt-4 max-w-2xl text-primary-foreground/75">{copy}</p>
        </div>
        <Button asChild variant="secondary" size="lg">
          <Link href={href}>{label}</Link>
        </Button>
      </div>
    </section>
  );
}
