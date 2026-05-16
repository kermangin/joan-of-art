import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">The Joan of Art</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            A woman-led transformation studio for brands whose business changes people.
            Foundation first. Everything else follows.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <Link href="/cocoon" className="hover:underline">Cocoon Consult</Link>
          <Link href="/winged-in-a-week" className="hover:underline">Winged in a Week</Link>
          <Link href="/qualifier" className="hover:underline">Qualifier</Link>
          <Link href="/dashboard" className="hover:underline">Client dashboard</Link>
        </div>
      </div>
    </footer>
  );
}
