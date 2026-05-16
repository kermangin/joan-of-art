"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  FileArchive,
  FileText,
  LayoutDashboard,
  Map,
  PenLine,
  Receipt,
  Route,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/questionnaire", label: "Questionnaire", icon: ClipboardList },
  { href: "/dashboard/audit", label: "Audit", icon: FileText },
  { href: "/dashboard/blueprint", label: "Blueprint", icon: Map },
  { href: "/dashboard/build-tracker", label: "Build tracker", icon: Route },
  { href: "/dashboard/edit-requests", label: "Edit requests", icon: PenLine },
  { href: "/dashboard/billing", label: "Billing", icon: Receipt },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-foreground/10 bg-primary text-primary-foreground md:sticky md:top-0 md:min-h-screen md:border-b-0 md:border-r">
      <div className="border-b border-primary-foreground/10 p-5">
        <Link href="/" className="block text-sm font-semibold uppercase tracking-[0.22em]">
          The Joan of Art
        </Link>
        <p className="mt-4 text-xs uppercase tracking-[0.24em] text-primary-foreground/45">
          Client portal
        </p>
        <p className="mt-3 text-sm leading-6 text-primary-foreground/68">
          Everything the client needs to hand it off without chasing the studio.
        </p>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-3 py-4 md:grid md:px-3">
        {navItems.map((item) => (
          /* Exact matching keeps Overview from appearing active across every dashboard route. */
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex min-w-fit items-center gap-3 rounded-md border border-transparent px-3 py-2.5 text-sm text-primary-foreground/68 transition hover:border-primary-foreground/10 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              pathname === item.href &&
                "border-primary-foreground/15 bg-primary-foreground/10 text-primary-foreground",
            )}
          >
            <span className="grid size-7 place-items-center rounded-sm bg-primary-foreground/10 group-hover:bg-primary-foreground/15">
              <item.icon className="size-4" />
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="hidden p-5 md:block">
        <div className="rounded-md border border-primary-foreground/15 bg-primary-foreground/[0.03] p-4 text-sm">
          <FileArchive className="mb-3 size-4" />
          <p className="font-medium">Workspace preview</p>
          <p className="mt-2 leading-6 text-primary-foreground/62">
            Files, deliverables, and future Supabase Storage uploads will live here.
          </p>
        </div>
      </div>
    </aside>
  );
}
