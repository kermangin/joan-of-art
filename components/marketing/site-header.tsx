import Link from "next/link";

import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/cocoon", label: "Cocoon" },
  { href: "/winged-in-a-week", label: "Winged" },
  { href: "/qualifier", label: "Qualifier" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="font-semibold tracking-[0.18em] text-sm uppercase">
          The Joan of Art
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="/cocoon">Book the Cocoon</Link>
        </Button>
      </div>
    </header>
  );
}
